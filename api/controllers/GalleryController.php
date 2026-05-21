<?php
// api/controllers/GalleryController.php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../models/Gallery.php';

class GalleryController extends Controller {
    private $galleryModel;

    public function __construct() {
        $this->galleryModel = new Gallery();
    }

    // Fetches all gallery photos (Public & Admin)
    public function list() {
        try {
            $items = $this->galleryModel->getAll();
            $this->json([
                'success' => true,
                'gallery' => $items
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to fetch gallery items.'], 500);
        }
    }

    // Uploads a new gallery image (Admin Only)
    public function upload() {
        $this->requireAdmin();

        $title = trim($_POST['title'] ?? '');
        $category = trim($_POST['category'] ?? 'General');

        if (empty($title)) {
            $this->json(['success' => false, 'message' => 'Please provide an image title.'], 400);
        }

        if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
            $this->json(['success' => false, 'message' => 'Please select a valid image file to upload.'], 400);
        }

        // Validate and move uploaded file
        $imageUrl = $this->handleImageUpload($_FILES['image']);
        if (!$imageUrl) {
            $this->json(['success' => false, 'message' => 'Failed to process image upload.'], 500);
        }

        try {
            $galleryId = $this->galleryModel->create($title, $imageUrl, $category);
            $this->json([
                'success' => true,
                'message' => 'Gallery image uploaded successfully!',
                'gallery_id' => $galleryId
            ]);
        } catch (Exception $e) {
            // Cleanup file on DB insert error
            $filePath = __DIR__ . '/../' . $imageUrl;
            if (file_exists($filePath)) {
                @unlink($filePath);
            }
            $this->json(['success' => false, 'message' => 'Failed to record gallery image in database.'], 500);
        }
    }

    // Deletes a gallery image (Admin Only)
    public function delete($id) {
        $this->requireAdmin();

        $item = $this->galleryModel->findById($id);
        if (!$item) {
            $this->json(['success' => false, 'message' => 'Gallery image not found.'], 404);
        }

        try {
            // Delete physical image file
            $filePath = __DIR__ . '/../' . $item['image_url'];
            if (file_exists($filePath)) {
                @unlink($filePath);
            }

            $this->galleryModel->delete($id);
            $this->json([
                'success' => true,
                'message' => 'Gallery image deleted successfully!'
            ]);
        } catch (Exception $e) {
            $this->json(['success' => false, 'message' => 'Failed to delete gallery image.'], 500);
        }
    }

    // Secure image upload processor
    private function handleImageUpload($file) {
        $allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        $allowedExts = ['jpg', 'jpeg', 'png', 'webp'];
        
        $fileInfo = pathinfo($file['name']);
        $extension = strtolower($fileInfo['extension'] ?? '');
        
        if (!in_array($file['type'], $allowedTypes) || !in_array($extension, $allowedExts)) {
            $this->json([
                'success' => false, 
                'message' => 'Invalid format. Allowed formats: JPG, JPEG, PNG, WEBP.'
            ], 400);
        }

        if ($file['size'] > 5 * 1024 * 1024) { // 5MB limit
            $this->json([
                'success' => false, 
                'message' => 'Image file size exceeds 5MB limit.'
            ], 400);
        }

        // Setup uploads/gallery directory
        $uploadDir = __DIR__ . '/../uploads/gallery/';
        if (!file_exists($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $fileName = uniqid('gallery_') . '.' . $extension;
        $targetPath = $uploadDir . $fileName;

        if (move_uploaded_file($file['tmp_name'], $targetPath)) {
            return 'uploads/gallery/' . $fileName;
        }

        return null;
    }
}
