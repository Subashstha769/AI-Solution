<?php
// api/models/Gallery.php

require_once __DIR__ . '/../core/Model.php';

class Gallery extends Model {
    
    // Fetches all gallery images
    public function getAll() {
        $stmt = $this->db->query("SELECT * FROM gallery ORDER BY created_at DESC");
        return $stmt->fetchAll();
    }

    // Finds image details by ID
    public function findById($id) {
        $stmt = $this->db->query("SELECT * FROM gallery WHERE id = :id LIMIT 1", ['id' => $id]);
        return $stmt->fetch();
    }

    // Inserts a new image
    public function create($title, $image_url, $category = 'General') {
        $sql = "INSERT INTO gallery (title, image_url, category) VALUES (:title, :image_url, :category)";
        
        $params = [
            'title'     => $title,
            'image_url' => $image_url,
            'category'  => $category
        ];

        $this->db->query($sql, $params);
        return $this->pdo->lastInsertId();
    }

    // Deletes an image record
    public function delete($id) {
        return $this->db->query("DELETE FROM gallery WHERE id = :id", ['id' => $id]);
    }
}
