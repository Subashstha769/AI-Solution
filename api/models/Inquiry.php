<?php
// api/models/Inquiry.php

require_once __DIR__ . '/../core/Model.php';

class Inquiry extends Model {
    
    // Submits a new inquiry
    public function create($name, $email, $phone, $company_name, $country, $job_title, $job_details) {
        $sql = "INSERT INTO inquiries (name, email, phone, company_name, country, job_title, job_details, status) 
                VALUES (:name, :email, :phone, :company_name, :country, :job_title, :job_details, 'pending')";
        
        $params = [
            'name'         => $name,
            'email'        => $email,
            'phone'        => $phone,
            'company_name' => $company_name,
            'country'      => $country,
            'job_title'    => $job_title,
            'job_details'  => $job_details
        ];
        
        $this->db->query($sql, $params);
        return $this->pdo->lastInsertId();
    }

    // Fetches all inquiries
    public function getAll() {
        $stmt = $this->db->query("SELECT * FROM inquiries ORDER BY created_at DESC");
        return $stmt->fetchAll();
    }

    // Fetches inquiries submitted with a given email (logged-in user)
    public function getByEmail($email) {
        $stmt = $this->db->query(
            "SELECT id, name, email, phone, company_name, country, job_title, job_details, status, created_at
             FROM inquiries WHERE email = :email ORDER BY created_at DESC",
            ['email' => $email]
        );
        return $stmt->fetchAll();
    }

    // Updates status (pending, in_progress, resolved)
    public function updateStatus($id, $status) {
        $sql = "UPDATE inquiries SET status = :status WHERE id = :id";
        return $this->db->query($sql, [
            'status' => $status,
            'id'     => $id
        ]);
    }

    // Aggregates dashboard statistics
    public function getStats() {
        $total = $this->db->query("SELECT COUNT(*) as count FROM inquiries")->fetch()['count'];
        $pending = $this->db->query("SELECT COUNT(*) as count FROM inquiries WHERE status = 'pending'")->fetch()['count'];
        $inProgress = $this->db->query("SELECT COUNT(*) as count FROM inquiries WHERE status = 'in_progress'")->fetch()['count'];
        $resolved = $this->db->query("SELECT COUNT(*) as count FROM inquiries WHERE status = 'resolved'")->fetch()['count'];
        
        $usersCount = $this->db->query("SELECT COUNT(*) as count FROM users WHERE role = 'user'")->fetch()['count'];
        $eventsCount = $this->db->query("SELECT COUNT(*) as count FROM events")->fetch()['count'];
        $galleryCount = $this->db->query("SELECT COUNT(*) as count FROM gallery")->fetch()['count'];

        return [
            'total_inquiries' => $total,
            'pending_inquiries' => $pending,
            'in_progress_inquiries' => $inProgress,
            'resolved_inquiries' => $resolved,
            'total_users' => $usersCount,
            'total_events' => $eventsCount,
            'total_gallery' => $galleryCount
        ];
    }

    // Fetches a single inquiry by ID
    public function getById($id) {
        $stmt = $this->db->query("SELECT * FROM inquiries WHERE id = :id", ['id' => $id]);
        return $stmt->fetch();
    }

    // Updates an inquiry
    public function update($id, $name, $phone, $company_name, $country, $job_title, $job_details) {
        $sql = "UPDATE inquiries 
                SET name = :name, phone = :phone, company_name = :company_name, country = :country, job_title = :job_title, job_details = :job_details 
                WHERE id = :id";
        return $this->db->query($sql, [
            'name'         => $name,
            'phone'        => $phone,
            'company_name' => $company_name,
            'country'      => $country,
            'job_title'    => $job_title,
            'job_details'  => $job_details,
            'id'           => $id
        ]);
    }

    // Deletes an inquiry
    public function delete($id) {
        $sql = "DELETE FROM inquiries WHERE id = :id";
        return $this->db->query($sql, ['id' => $id]);
    }
}
