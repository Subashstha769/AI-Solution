<?php
// api/core/Model.php

require_once __DIR__ . '/Database.php';

class Model {
    protected $db;
    protected $pdo;

    public function __construct() {
        $this->db = Database::getInstance();
        $this->pdo = $this->db->getConnection();
    }
}
