<?php
// api/controllers/EventController.php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../models/Event.php';

class EventController extends Controller {
    private $eventModel;

    public function __construct() {
        $this->eventModel = new Event();
    }

    // Retrieves all events (Public & Admin)
    public function list() {
        try {
            $events = $this->eventModel->getAll();
            $upcoming = $this->eventModel->getUpcoming();
            
            $this->json([
                'success' => true,
                'events' => $events,
                'upcoming' => $upcoming
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to fetch events.'], 500);
        }
    }

    // Creates a new technology event (Admin Only)
    public function create() {
        $this->requireAdmin();

        // 1. Parse parameters (from $_POST because of multipart/form-data upload)
        $title = trim($_POST['title'] ?? '');
        $description = trim($_POST['description'] ?? '');
        $eventDate = trim($_POST['event_date'] ?? '');
        $location = trim($_POST['location'] ?? '');
        
        if (empty($title) || empty($description) || empty($eventDate) || empty($location)) {
            $this->json(['success' => false, 'message' => 'Please fill in all event details.'], 400);
        }

        // 2. Handle image upload if provided
        $imageUrl = null;
        if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            $imageUrl = $this->handleImageUpload($_FILES['image']);
        }

        try {
            $eventId = $this->eventModel->create($title, $description, $eventDate, $location, $imageUrl);
            $this->json([
                'success' => true,
                'message' => 'Event created successfully!',
                'event_id' => $eventId
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to create event.'], 500);
        }
    }

    // Updates an event (Admin Only - Supports PUT JSON and POST Multipart)
    public function update($id) {
        $this->requireAdmin();

        $event = $this->eventModel->findById($id);
        if (!$event) {
            $this->json(['success' => false, 'message' => 'Event not found.'], 404);
        }

        // Handle both PUT (JSON) and POST (Multipart) request formats
        $isPost = ($_SERVER['REQUEST_METHOD'] === 'POST');
        $data = $isPost ? $_POST : $this->getBody();

        $title = trim($data['title'] ?? $event['title']);
        $description = trim($data['description'] ?? $event['description']);
        $eventDate = trim($data['event_date'] ?? $event['event_date']);
        $location = trim($data['location'] ?? $event['location']);
        $status = trim($data['status'] ?? $event['status']);
        
        // 2. Handle image upload if provided in POST request
        $imageUrl = $event['image_url'];
        if ($isPost && isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            // Delete old file if exists to keep disk clean
            if (!empty($event['image_url'])) {
                $oldPath = __DIR__ . '/../' . $event['image_url'];
                if (file_exists($oldPath)) {
                    @unlink($oldPath);
                }
            }
            $imageUrl = $this->handleImageUpload($_FILES['image']);
        }

        try {
            $this->eventModel->update($id, $title, $description, $eventDate, $location, $imageUrl, $status);
            $this->json([
                'success' => true,
                'message' => 'Event updated successfully!'
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to update event.'], 500);
        }
    }

    // Deletes an event (Admin Only)
    public function delete($id) {
        $this->requireAdmin();

        $event = $this->eventModel->findById($id);
        if (!$event) {
            $this->json(['success' => false, 'message' => 'Event not found.'], 404);
        }

        try {
            // Delete associated image file
            if (!empty($event['image_url'])) {
                $filePath = __DIR__ . '/../' . $event['image_url'];
                if (file_exists($filePath)) {
                    @unlink($filePath);
                }
            }

            $this->eventModel->delete($id);
            $this->json([
                'success' => true,
                'message' => 'Event deleted successfully!'
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to delete event.'], 500);
        }
    }

    // Helper: secure cover image upload validator
    private function handleImageUpload($file) {
        $allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        $allowedExts = ['jpg', 'jpeg', 'png', 'webp'];
        
        $fileInfo = pathinfo($file['name']);
        $extension = strtolower($fileInfo['extension'] ?? '');
        
        if (!in_array($file['type'], $allowedTypes) || !in_array($extension, $allowedExts)) {
            $this->json([
                'success' => false, 
                'message' => 'Invalid image format. Allowed formats: JPG, JPEG, PNG, WEBP.'
            ], 400);
        }

        if ($file['size'] > 5 * 1024 * 1024) { // 5MB limit
            $this->json([
                'success' => false, 
                'message' => 'Image file size exceeds 5MB limit.'
            ], 400);
        }

        // Setup uploads/events path
        $uploadDir = __DIR__ . '/../uploads/events/';
        if (!file_exists($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $fileName = uniqid('event_') . '.' . $extension;
        $targetPath = $uploadDir . $fileName;

        if (move_uploaded_file($file['tmp_name'], $targetPath)) {
            return 'uploads/events/' . $fileName;
        }

        return null;
    }
}
