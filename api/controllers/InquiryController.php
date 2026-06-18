<?php
// api/controllers/InquiryController.php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../models/Inquiry.php';

class InquiryController extends Controller
{
    private $inquiryModel;

    public function __construct()
    {
        $this->inquiryModel = new Inquiry();
    }

    // Handles Contact form submissions (Public)
    public function submit()
    {
        $data = $this->getBody();

        $name = trim($data['name'] ?? '');
        $email = trim($data['email'] ?? '');
        $phone = trim($data['phone'] ?? '');
        $companyName = trim($data['company_name'] ?? '');
        $country = trim($data['country'] ?? '');
        $jobTitle = trim($data['job_title'] ?? '');
        $jobDetails = trim($data['job_details'] ?? '');
        $recaptchaToken = $data['recaptcha_token'] ?? '';

        // Validate fields
        if (empty($name) || empty($email) || empty($phone) || empty($companyName) || empty($country) || empty($jobTitle) || empty($jobDetails)) {
            $this->json(['success' => false, 'message' => 'Please fill in all inquiry fields.'], 400);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->json(['success' => false, 'message' => 'Please enter a valid email address.'], 400);
        }

        // Validate Google reCAPTCHA v3
        $captcha = $this->verifyRecaptcha($recaptchaToken, 'contact_inquiry');
        if (!$captcha['ok']) {
            $this->json(['success' => false, 'message' => $captcha['message']], 400);
        }

        try {
            $inquiryId = $this->inquiryModel->create($name, $email, $phone, $companyName, $country, $jobTitle, $jobDetails);

            $this->json([
                'success' => true,
                'message' => 'Your inquiry has been successfully submitted! Our team will contact you shortly.',
                'inquiry_id' => $inquiryId
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to record inquiry. Please try again.'], 500);
        }
    }

    // Lists inquiries for the logged-in user (by email)
    public function myInquiries()
    {
        $this->requireAuth();

        try {
            $inquiries = $this->inquiryModel->getByEmail($_SESSION['user_email']);
            $this->json([
                'success' => true,
                'inquiries' => $inquiries
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to fetch your inquiries.'], 500);
        }
    }

    // Lists all inquiries (Admin Only)
    public function list()
    {
        $this->requireAdmin();

        try {
            $inquiries = $this->inquiryModel->getAll();
            $this->json([
                'success' => true,
                'inquiries' => $inquiries
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to fetch inquiries.'], 500);
        }
    }

    // Updates status (Admin Only)
    public function updateStatus($id)
    {
        $this->requireAdmin();
        $data = $this->getBody();
        $status = $data['status'] ?? '';

        if (!in_array($status, ['pending', 'in_progress', 'resolved'])) {
            $this->json(['success' => false, 'message' => 'Invalid status option.'], 400);
        }

        try {
            // Retrieve the inquiry first to get user's email, name, and ticket details
            $inquiry = $this->inquiryModel->getById($id);
            if (!$inquiry) {
                $this->json(['success' => false, 'message' => 'Inquiry not found.'], 404);
            }

            // Update status in database
            $this->inquiryModel->updateStatus($id, $status);

            // Trigger background CLI process to send email notification asynchronously (non-blocking)
            $phpBinary = '/Applications/XAMPP/xamppfiles/bin/php';
            if (!is_executable($phpBinary)) {
                $phpBinary = 'php'; // fallback to path
            }

            $workerPath = __DIR__ . '/../tools/send-mail-worker.php';
            $cmd = sprintf(
                '%s %s %s %s %s %s > /dev/null 2>&1 &',
                escapeshellcmd($phpBinary),
                escapeshellarg($workerPath),
                escapeshellarg($inquiry['email']),
                escapeshellarg($inquiry['name']),
                escapeshellarg($inquiry['job_title']),
                escapeshellarg($status)
            );
            exec($cmd);

            $this->json([
                'success' => true,
                'message' => 'Inquiry status updated successfully and notification queued!'
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to update inquiry status.'], 500);
        }
    }

    // Fetches stats for dashboard (Admin Only)
    public function stats()
    {
        $this->requireAdmin();

        try {
            $stats = $this->inquiryModel->getStats();
            $this->json([
                'success' => true,
                'stats' => $stats
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to fetch dashboard metrics.'], 500);
        }
    }

    // Updates a user's own inquiry
    public function update($id)
    {
        $this->requireAuth();
        $data = $this->getBody();

        $inquiry = $this->inquiryModel->getById($id);
        if (!$inquiry) {
            $this->json(['success' => false, 'message' => 'Inquiry not found.'], 404);
        }

        if ($inquiry['email'] !== $_SESSION['user_email']) {
            $this->json(['success' => false, 'message' => 'Forbidden: You do not own this inquiry.'], 403);
        }

        $name = trim($data['name'] ?? '');
        $phone = trim($data['phone'] ?? '');
        $companyName = trim($data['company_name'] ?? '');
        $country = trim($data['country'] ?? '');
        $jobTitle = trim($data['job_title'] ?? '');
        $jobDetails = trim($data['job_details'] ?? '');

        if (empty($name) || empty($phone) || empty($companyName) || empty($country) || empty($jobTitle) || empty($jobDetails)) {
            $this->json(['success' => false, 'message' => 'Please fill in all inquiry fields.'], 400);
        }

        try {
            $this->inquiryModel->update($id, $name, $phone, $companyName, $country, $jobTitle, $jobDetails);
            $this->json([
                'success' => true,
                'message' => 'Inquiry updated successfully!'
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to update inquiry.'], 500);
        }
    }

    // Deletes a user's own inquiry
    public function delete($id)
    {
        $this->requireAuth();

        $inquiry = $this->inquiryModel->getById($id);
        if (!$inquiry) {
            $this->json(['success' => false, 'message' => 'Inquiry not found.'], 404);
        }

        if ($inquiry['email'] !== $_SESSION['user_email']) {
            $this->json(['success' => false, 'message' => 'Forbidden: You do not own this inquiry.'], 403);
        }

        try {
            $this->inquiryModel->delete($id);
            $this->json([
                'success' => true,
                'message' => 'Inquiry deleted successfully!'
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to delete inquiry.'], 500);
        }
    }

    // Deletes an inquiry (Admin Only)
    public function deleteByAdmin($id)
    {
        $this->requireAdmin();

        $inquiry = $this->inquiryModel->getById($id);
        if (!$inquiry) {
            $this->json(['success' => false, 'message' => 'Inquiry not found.'], 404);
        }

        try {
            $this->inquiryModel->delete($id);
            $this->json([
                'success' => true,
                'message' => 'Inquiry deleted successfully!'
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to delete inquiry.'], 500);
        }
    }
}
