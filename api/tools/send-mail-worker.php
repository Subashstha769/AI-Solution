<?php
/**
 * Background email worker.
 * Runs in CLI mode to execute SMTP operations asynchronously.
 */

if (php_sapi_name() !== 'cli') {
    die("Error: This script can only be run from the CLI.\n");
}

if ($argc < 5) {
    die("Usage: php send-mail-worker.php <email> <name> <job_title> <status>\n");
}

$email    = $argv[1];
$name     = $argv[2];
$jobTitle = $argv[3];
$status   = $argv[4];

require_once __DIR__ . '/../core/Mailer.php';

Mailer::sendInquiryStatusEmail($email, $name, $jobTitle, $status);
