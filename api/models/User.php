<?php
// api/models/User.php

require_once __DIR__ . '/../core/Model.php';

class User extends Model {
    
    // Finds a user by email
    public function findByEmail($email) {
        $stmt = $this->db->query("SELECT * FROM users WHERE email = :email LIMIT 1", ['email' => $email]);
        return $stmt->fetch();
    }

    // Finds a user by ID
    public function findById($id) {
        $stmt = $this->db->query("SELECT id, name, email, phone, role, mfa_enabled, created_at FROM users WHERE id = :id LIMIT 1", ['id' => $id]);
        return $stmt->fetch();
    }

    // Finds a user by ID including OTP fields (for MFA verification)
    public function findByIdWithOtp($id) {
        $stmt = $this->db->query("SELECT * FROM users WHERE id = :id LIMIT 1", ['id' => $id]);
        return $stmt->fetch();
    }

    // Creates a new user record with hashed password
    public function create($name, $email, $hashedPassword, $phone, $role = 'user') {
        $sql = "INSERT INTO users (name, email, password, phone, role, mfa_enabled) 
                VALUES (:name, :email, :password, :phone, :role, 1)";
        
        $params = [
            'name'     => $name,
            'email'    => $email,
            'password' => $hashedPassword,
            'phone'    => $phone,
            'role'     => $role
        ];
        
        $this->db->query($sql, $params);
        return $this->pdo->lastInsertId();
    }

    // Updates OTP code and expiration for MFA
    public function updateOtp($id, $otp, $expiresAt) {
        $sql = "UPDATE users SET otp_code = :otp_code, otp_expires_at = :otp_expires_at WHERE id = :id";
        return $this->db->query($sql, [
            'otp_code'       => $otp,
            'otp_expires_at' => $expiresAt,
            'id'             => $id
        ]);
    }

    // Clears the OTP code once successfully authenticated
    public function clearOtp($id) {
        $sql = "UPDATE users SET otp_code = NULL, otp_expires_at = NULL WHERE id = :id";
        return $this->db->query($sql, ['id' => $id]);
    }

    // Gets all users (excluding passwords)
    public function getAll() {
        $stmt = $this->db->query("SELECT id, name, email, phone, role, mfa_enabled, created_at FROM users ORDER BY created_at DESC");
        return $stmt->fetchAll();
    }

    // Deletes a user account
    public function delete($id) {
        return $this->db->query("DELETE FROM users WHERE id = :id", ['id' => $id]);
    }
}
