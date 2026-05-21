<?php
// api/controllers/AuthController.php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../core/Mailer.php';
require_once __DIR__ . '/../models/User.php';

class AuthController extends Controller {
    private $userModel;

    public function __construct() {
        $this->userModel = new User();
    }

    // Handles optional User Registration
    public function register() {
        $data = $this->getBody();

        // 1. Verify inputs
        $name = trim($data['name'] ?? '');
        $email = trim($data['email'] ?? '');
        $password = trim($data['password'] ?? '');
        $phone = trim($data['phone'] ?? '');
        $recaptchaToken = $data['recaptcha_token'] ?? '';

        if (empty($name) || empty($email) || empty($password) || empty($phone)) {
            $this->json(['success' => false, 'message' => 'Please fill in all required fields.'], 400);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->json(['success' => false, 'message' => 'Invalid email address.'], 400);
        }

        // Enforce password strength (e.g. min 8 chars, numbers, caps)
        if (strlen($password) < 8 || !preg_match("/[0-9]/", $password) || !preg_match("/[A-Z]/", $password)) {
            $this->json(['success' => false, 'message' => 'Password must be at least 8 characters long, contain at least one uppercase letter and one number.'], 400);
        }

        // 2. Google reCAPTCHA v3 Validation
        $captcha = $this->verifyRecaptcha($recaptchaToken, 'register');
        if (!$captcha['ok']) {
            $this->json(['success' => false, 'message' => $captcha['message']], 400);
        }

        // 3. Check duplicate email
        $existing = $this->userModel->findByEmail($email);
        if ($existing) {
            $this->json(['success' => false, 'message' => 'Email address is already registered.'], 400);
        }

        // 4. Create user
        try {
            $hashed = password_hash($password, PASSWORD_BCRYPT);
            $userId = $this->userModel->create($name, $email, $hashed, $phone, 'user');
            
            $this->json([
                'success' => true,
                'message' => 'Registration successful! You can now log in.'
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Registration failed. Please try again.'], 500);
        }
    }

    // Handles regular User Login
    public function login() {
        $data = $this->getBody();

        $email = trim($data['email'] ?? '');
        $password = trim($data['password'] ?? '');
        $recaptchaToken = $data['recaptcha_token'] ?? '';

        if (empty($email) || empty($password)) {
            $this->json(['success' => false, 'message' => 'Please fill in all fields.'], 400);
        }

        // 1. Google reCAPTCHA v3 Validation
        $captcha = $this->verifyRecaptcha($recaptchaToken, 'login');
        if (!$captcha['ok']) {
            $this->json(['success' => false, 'message' => $captcha['message']], 400);
        }

        // 2. Find user & Validate
        $user = $this->userModel->findByEmail($email);
        if (!$user || !password_verify($password, $user['password'])) {
            $this->json(['success' => false, 'message' => 'Invalid email or password.'], 401);
        }

        // If the user tries to login with admin email on standard user login page,
        // redirect/hint them or let it process. But since only admin can access admin dashboard,
        // we'll handle admin credentials properly below or at the admin panel access logic.
        
        // 3. Handle MFA (OTP code generation & sending)
        if ($user['mfa_enabled']) {
            $otp = strval(rand(100000, 999999));
            $expiresAt = date('Y-m-d H:i:s', strtotime('+5 minutes'));
            
            $this->userModel->updateOtp($user['id'], $otp, $expiresAt);
            $_SESSION['temp_mfa_user_id'] = $user['id'];

            $this->respondMfaOtp(
                $user['email'],
                $user['name'],
                $otp,
                'An OTP code was sent to your email. Please enter it to verify.'
            );
        }

        // 4. Session allocation directly if MFA disabled (fallback)
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_name'] = $user['name'];
        $_SESSION['user_email'] = $user['email'];
        $_SESSION['user_role'] = $user['role'];

        $this->json([
            'success' => true,
            'user' => $this->formatUser($user),
            'message' => 'Login successful!'
        ]);
    }

    // Handles strict Admin Login
    public function adminLogin() {
        $data = $this->getBody();

        $email = trim($data['email'] ?? '');
        $password = trim($data['password'] ?? '');
        $recaptchaToken = $data['recaptcha_token'] ?? '';

        if (empty($email) || empty($password)) {
            $this->json(['success' => false, 'message' => 'Please fill in all fields.'], 400);
        }

        // STRICT ADMIN EMAIL RULE
        $config = require __DIR__ . '/../config/keys.php';
        $adminEmail = $config['admin']['email']; // subashstha769@gmail.com

        if ($email !== $adminEmail) {
            $this->json(['success' => false, 'message' => 'Access Denied: Email not authorized for administration.'], 403);
        }

        // 1. Google reCAPTCHA v3 Validation
        $captcha = $this->verifyRecaptcha($recaptchaToken, 'admin_login');
        if (!$captcha['ok']) {
            $this->json(['success' => false, 'message' => $captcha['message']], 400);
        }

        // 2. Find user & Validate
        $user = $this->userModel->findByEmail($email);
        if (!$user || !password_verify($password, $user['password']) || $user['role'] !== 'admin') {
            $this->json(['success' => false, 'message' => 'Invalid admin credentials.'], 401);
        }

        // 3. Send Admin OTP for MFA
        $otp = strval(rand(100000, 999999));
        $expiresAt = date('Y-m-d H:i:s', strtotime('+5 minutes'));
        
        $this->userModel->updateOtp($user['id'], $otp, $expiresAt);
        $_SESSION['temp_mfa_user_id'] = $user['id'];

        $this->respondMfaOtp(
            $user['email'],
            $user['name'],
            $otp,
            'Administrator verification required. OTP sent to your email.'
        );
    }

    // Verifies the MFA OTP code
    public function verifyOtp() {
        $data = $this->getBody();
        $code = trim($data['code'] ?? '');

        if (empty($code)) {
            $this->json(['success' => false, 'message' => 'Please enter the verification code.'], 400);
        }

        if (!isset($_SESSION['temp_mfa_user_id'])) {
            $this->json(['success' => false, 'message' => 'Session expired. Please log in again.'], 400);
        }

        $userId = $_SESSION['temp_mfa_user_id'];
        $fullUser = $this->userModel->findByIdWithOtp($userId);

        if (!$fullUser || $fullUser['otp_code'] !== $code) {
            $this->json(['success' => false, 'message' => 'Invalid verification code.'], 400);
        }

        // Check expiry
        if (strtotime($fullUser['otp_expires_at']) < time()) {
            $this->json(['success' => false, 'message' => 'Verification code has expired. Please request a new one.'], 400);
        }

        // Successful authentication
        $this->userModel->clearOtp($userId);
        unset($_SESSION['temp_mfa_user_id']);

        $_SESSION['user_id'] = $fullUser['id'];
        $_SESSION['user_name'] = $fullUser['name'];
        $_SESSION['user_email'] = $fullUser['email'];
        $_SESSION['user_role'] = $fullUser['role'];

        $this->json([
            'success' => true,
            'user' => $this->formatUser($fullUser),
            'message' => 'Verification successful! Welcome.'
        ]);
    }

    // Resends the OTP
    public function resendOtp() {
        if (!isset($_SESSION['temp_mfa_user_id'])) {
            $this->json(['success' => false, 'message' => 'Session expired. Please log in again.'], 400);
        }

        $userId = $_SESSION['temp_mfa_user_id'];
        $user = $this->userModel->findByIdWithOtp($userId);

        if (!$user) {
            $this->json(['success' => false, 'message' => 'User not found.'], 404);
        }

        $otp = strval(rand(100000, 999999));
        $expiresAt = date('Y-m-d H:i:s', strtotime('+5 minutes'));
        
        $this->userModel->updateOtp($userId, $otp, $expiresAt);

        $mailResult = Mailer::sendOtpEmail($user['email'], $user['name'], $otp);
        $config = Mailer::getConfig();

        if ($mailResult['sent']) {
            $this->json(['success' => true, 'email_sent' => true, 'message' => 'A new OTP code has been sent to your email.']);
        } elseif (!empty($config['log_fallback'])) {
            $this->json([
                'success' => true,
                'email_sent' => false,
                'message' => 'New code generated. Email delivery failed — check Spam or api/logs/otp.log.',
            ]);
        } else {
            $this->json(['success' => false, 'message' => 'Failed to send OTP email. See api/logs/mail-error.log'], 500);
        }
    }

    // Fetches current active user context
    public function me() {
        if (!isset($_SESSION['user_id'])) {
            $this->json(['success' => false, 'authenticated' => false], 200);
        }

        $user = $this->userModel->findById($_SESSION['user_id']);
        if ($user) {
            $this->json([
                'success' => true,
                'authenticated' => true,
                'user' => $this->formatUser($user)
            ]);
        } else {
            $this->json(['success' => false, 'authenticated' => false], 200);
        }
    }

    // Logs the user out
    public function logout() {
        // Clear session details
        $_SESSION = [];
        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000,
                $params["path"], $params["domain"],
                $params["secure"], $params["httponly"]
            );
        }
        session_destroy();

        $this->json(['success' => true, 'message' => 'Logged out successfully.']);
    }

    // Standard user payload for API responses
    private function formatUser($user) {
        return [
            'id' => (int) $user['id'],
            'name' => $user['name'],
            'email' => $user['email'],
            'role' => $user['role']
        ];
    }

    /** Send MFA OTP and return JSON for the verification modal */
    private function respondMfaOtp(string $email, string $name, string $otp, string $successMessage): void {
        $mailResult = Mailer::sendOtpEmail($email, $name, $otp);
        $config = Mailer::getConfig();

        if ($mailResult['sent']) {
            $this->json([
                'success' => true,
                'mfa_required' => true,
                'email_sent' => true,
                'message' => $successMessage,
            ]);
        }

        if (!empty($config['log_fallback'])) {
            $this->json([
                'success' => true,
                'mfa_required' => true,
                'email_sent' => false,
                'message' => 'Verification code is ready. Email could not be delivered — check Spam/Junk or read api/logs/otp.log on this server.',
            ]);
        }

        $this->json([
            'success' => false,
            'message' => 'Failed to send verification email. Update your Gmail App Password in api/config/mail.local.php (see mail.local.php.example). Details: api/logs/mail-error.log',
        ], 500);
    }
}
