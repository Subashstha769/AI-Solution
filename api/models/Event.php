<?php
// api/models/Event.php

require_once __DIR__ . '/../core/Model.php';

class Event extends Model {
    
    // Fetches all events
    public function getAll() {
        $stmt = $this->db->query("SELECT * FROM events ORDER BY event_date DESC");
        return $stmt->fetchAll();
    }

    // Fetches upcoming events (dynamic feed for pages)
    public function getUpcoming() {
        $stmt = $this->db->query("SELECT * FROM events WHERE event_date >= NOW() AND status = 'upcoming' ORDER BY event_date ASC");
        return $stmt->fetchAll();
    }

    // Finds an event by ID
    public function findById($id) {
        $stmt = $this->db->query("SELECT * FROM events WHERE id = :id LIMIT 1", ['id' => $id]);
        return $stmt->fetch();
    }

    // Inserts a new event
    public function create($title, $description, $event_date, $location, $image_url) {
        $sql = "INSERT INTO events (title, description, event_date, location, image_url, status) 
                VALUES (:title, :description, :event_date, :location, :image_url, 'upcoming')";
        
        $params = [
            'title'       => $title,
            'description' => $description,
            'event_date'  => $event_date,
            'location'    => $location,
            'image_url'   => $image_url
        ];

        $this->db->query($sql, $params);
        return $this->pdo->lastInsertId();
    }

    // Updates an existing event
    public function update($id, $title, $description, $event_date, $location, $image_url, $status) {
        $sql = "UPDATE events SET 
                title = :title, 
                description = :description, 
                event_date = :event_date, 
                location = :location, 
                image_url = :image_url, 
                status = :status 
                WHERE id = :id";
        
        $params = [
            'title'       => $title,
            'description' => $description,
            'event_date'  => $event_date,
            'location'    => $location,
            'image_url'   => $image_url,
            'status'      => $status,
            'id'          => $id
        ];

        return $this->db->query($sql, $params);
    }

    // Deletes an event
    public function delete($id) {
        return $this->db->query("DELETE FROM events WHERE id = :id", ['id' => $id]);
    }
}
