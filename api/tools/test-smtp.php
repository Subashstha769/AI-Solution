<?php
/**
 * SMTP test script — run from terminal:
 * /Applications/XAMPP/xamppfiles/bin/php api/tools/test-smtp.php
 *
 * Or open in browser (local only):
 * http://localhost/ai-solution/api/tools/test-smtp.php
 */
require_once __DIR__ . '/../core/Mailer.php';

header('Content-Type: text/plain; charset=utf-8');

$config = Mailer::getConfig();
$to = $config['smtp']['username'] ?? 'subashstha769@gmail.com';

echo "AI Solution — SMTP test\n";
echo "Sending test OTP to: {$to}\n\n";

$result = Mailer::sendOtpEmail($to, 'SMTP Test', '123456');

if ($result['sent']) {
    echo "SUCCESS: Email sent via Gmail SMTP.\n";
    echo "Check your inbox (and Spam) for the test message.\n";
} else {
    echo "FAILED: " . ($result['error'] ?? 'Unknown error') . "\n\n";
    echo "Fix steps:\n";
    echo "1. Enable 2-Step Verification on your Google account\n";
    echo "2. Create a new App Password: https://myaccount.google.com/apppasswords\n";
    echo "3. Copy api/config/mail.local.php.example to mail.local.php\n";
    echo "4. Paste the 16-character app password (no spaces required)\n";
    echo "5. Run this test again\n\n";
    echo "Meanwhile OTP codes are logged to: api/logs/otp.log\n";
    echo "SMTP errors logged to: api/logs/mail-error.log\n";
}
