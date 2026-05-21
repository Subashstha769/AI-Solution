<?php
// api/controllers/UserController.php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../models/User.php';

class UserController extends Controller {
    private $userModel;

    public function __construct() {
        $this->userModel = new User();
    }

    // Lists all registered users (Admin Only)
    public function list() {
        $this->requireAdmin();

        try {
            $users = $this->userModel->getAll();
            $this->json([
                'success' => true,
                'users' => $users
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to fetch registered users.'], 500);
        }
    }

    // Deletes a user (Admin Only with safety checks)
    public function delete($id) {
        $this->requireAdmin();

        $user = $this->userModel->findById($id);
        if (!$user) {
            $this->json(['success' => false, 'message' => 'User not found.'], 404);
        }

        // Lockout Protections:
        // 1. Prevent deleting oneself
        if (intval($id) === intval($_SESSION['user_id'])) {
            $this->json(['success' => false, 'message' => 'Safety Protection: You cannot delete your own active administrator account.'], 400);
        }

        // 2. Prevent deleting the primary admin email
        $config = require __DIR__ . '/../config/keys.php';
        $primaryAdminEmail = $config['admin']['email']; // subashstha769@gmail.com

        if ($user['email'] === $primaryAdminEmail) {
            $this->json(['success' => false, 'message' => 'Safety Protection: The primary administrator account cannot be deleted.'], 400);
        }

        try {
            $this->userModel->delete($id);
            $this->json([
                'success' => true,
                'message' => 'User account successfully removed.'
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to delete user account.'], 500);
        }
    }
}
