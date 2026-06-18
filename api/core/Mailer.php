<?php
// api/core/Mailer.php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as MailerException;

require_once __DIR__ . '/../vendor/PHPMailer/src/Exception.php';
require_once __DIR__ . '/../vendor/PHPMailer/src/PHPMailer.php';
require_once __DIR__ . '/../vendor/PHPMailer/src/SMTP.php';

class Mailer {
    /** Load mail config with optional mail.local.php overrides */
    public static function getConfig(): array {
        $config = require __DIR__ . '/../config/mail.php';
        $localPath = __DIR__ . '/../config/mail.local.php';

        if (file_exists($localPath)) {
            $local = require $localPath;
            if (is_array($local)) {
                $config = array_replace_recursive($config, $local);
            }
        }

        return $config;
    }

    /**
     * Send MFA OTP email. Always logs OTP locally when log_fallback is enabled.
     * @return array{sent: bool, error: string|null}
     */
    public static function sendOtpEmail(string $email, string $name, string $otp): array {
        $config = self::getConfig();

        if (!empty($config['log_fallback'])) {
            self::logOtp($config, $email, $name, $otp);
        }

        try {
            $subject = 'AI Solution - Your verification code';
            $body = self::buildOtpHtml($name, $otp);
            $altBody = "AI Solution MFA code: {$otp}\nValid for 5 minutes.";
            
            self::sendHtmlEmail($config, $email, $name, $subject, $body, $altBody);
            return ['sent' => true, 'error' => null];
        } catch (MailerException $e) {
            self::logMailError($config, $email, $e->getMessage());
            return ['sent' => false, 'error' => $e->getMessage()];
        } catch (\Exception $e) {
            self::logMailError($config, $email, $e->getMessage());
            return ['sent' => false, 'error' => $e->getMessage()];
        }
    }

    /**
     * Send Inquiry Status update email.
     * @return array{sent: bool, error: string|null}
     */
    public static function sendInquiryStatusEmail(string $email, string $name, string $jobTitle, string $status): array {
        $config = self::getConfig();

        try {
            $statusLabel = self::getStatusLabel($status);
            $subject = "AI Solution - Inquiry Status Update: [{$statusLabel}]";
            $body = self::buildInquiryStatusHtml($name, $jobTitle, $status);
            $altBody = "Hello {$name},\n\nThe status of your inquiry '{$jobTitle}' has been updated to {$statusLabel}.\n\nThank you for choosing AI Solution.";
            
            self::sendHtmlEmail($config, $email, $name, $subject, $body, $altBody);
            return ['sent' => true, 'error' => null];
        } catch (MailerException $e) {
            self::logMailError($config, $email, $e->getMessage());
            return ['sent' => false, 'error' => $e->getMessage()];
        } catch (\Exception $e) {
            self::logMailError($config, $email, $e->getMessage());
            return ['sent' => false, 'error' => $e->getMessage()];
        }
    }

    private static function getStatusLabel(string $status): string {
        switch ($status) {
            case 'pending':
                return 'Pending';
            case 'in_progress':
                return 'In Progress';
            case 'resolved':
                return 'Resolved';
            default:
                return ucfirst($status);
        }
    }

    private static function getStatusColors(string $status): array {
        switch ($status) {
            case 'pending':
                return [
                    'bg'     => '#fef3c7', // light amber
                    'text'   => '#d97706', // dark amber
                    'border' => '#fde68a'
                ];
            case 'in_progress':
                return [
                    'bg'     => '#dbeafe', // light blue
                    'text'   => '#2563eb', // dark blue
                    'border' => '#bfdbfe'
                ];
            case 'resolved':
                return [
                    'bg'     => '#dcfce7', // light green
                    'text'   => '#16a34a', // dark green
                    'border' => '#bbf7d0'
                ];
            default:
                return [
                    'bg'     => '#f3f4f6', // gray
                    'text'   => '#4b5563', // dark gray
                    'border' => '#e5e7eb'
                ];
        }
    }

    private static function buildInquiryStatusHtml(string $name, string $jobTitle, string $status): string {
        $safeName     = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
        $safeJobTitle = htmlspecialchars($jobTitle, ENT_QUOTES, 'UTF-8');
        $statusLabel  = self::getStatusLabel($status);
        $colors       = self::getStatusColors($status);

        return "
            <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #ffffff;'>
                <div style='text-align: center; margin-bottom: 20px;'>
                    <h2 style='color: #4f46e5; margin: 0; font-size: 24px; font-weight: bold;'>AI Solution</h2>
                    <p style='color: #6b7280; font-size: 14px; margin-top: 5px;'>Sunderland Innovation &amp; Automation</p>
                </div>
                <hr style='border: 0; border-top: 1px solid #f3f4f6; margin-bottom: 20px;'>
                <p style='font-size: 16px; color: #374151;'>Hello <strong>{$safeName}</strong>,</p>
                <p style='font-size: 16px; color: #374151;'>The status of your query/ticket regarding <strong>&ldquo;{$safeJobTitle}&rdquo;</strong> has been updated.</p>
                
                <div style='background-color: {$colors['bg']}; border: 1px solid {$colors['border']}; text-align: center; padding: 15px; border-radius: 8px; margin: 25px 0;'>
                    <span style='font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #6b7280; display: block; margin-bottom: 5px;'>Current Status</span>
                    <span style='font-size: 24px; font-weight: bold; color: {$colors['text']};'>{$statusLabel}</span>
                </div>
                
                <p style='font-size: 16px; color: #374151;'>If you are a registered user, you can view the complete history and details of your inquiries by logging into your dashboard.</p>
                <p style='font-size: 14px; color: #6b7280; margin-top: 30px; border-top: 1px solid #f3f4f6; padding-top: 15px; text-align: center;'>This is an automated notification. Please do not reply directly to this email.</p>
            </div>";
    }

    private static function sendHtmlEmail(array $config, string $email, string $name, string $subject, string $body, string $altBody): void {
        $smtp = $config['smtp'];

        if (empty($smtp['username']) || empty($smtp['password'])) {
            throw new MailerException('SMTP username or app password is not configured.');
        }

        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host       = $smtp['host'] ?? 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = $smtp['username'];
        $mail->Password   = str_replace(' ', '', $smtp['password']); // strip spaces from app password
        $mail->Port       = (int) ($smtp['port'] ?? 587);
        $mail->CharSet    = 'UTF-8';
        $mail->Timeout    = 20;

        $secure = strtolower($smtp['secure'] ?? 'tls');
        if ($secure === 'ssl' || (int) $mail->Port === 465) {
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
            $mail->Port       = 465;
        } else {
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port       = (int) ($smtp['port'] ?? 587);
        }

        // XAMPP/local PHP often lacks CA bundle — required for Gmail TLS
        $mail->SMTPOptions = [
            'ssl' => [
                'verify_peer'       => true,
                'verify_peer_name'  => true,
                'allow_self_signed' => false,
            ],
        ];

        $caFile = self::resolveCaBundle();
        if ($caFile !== null) {
            $mail->SMTPOptions['ssl']['cafile'] = $caFile;
        } else {
            // Fallback for local XAMPP when no CA bundle is available
            $mail->SMTPOptions['ssl']['verify_peer'] = false;
            $mail->SMTPOptions['ssl']['verify_peer_name'] = false;
            $mail->SMTPOptions['ssl']['allow_self_signed'] = true;
        }

        $fromEmail = $smtp['from_email'] ?? $smtp['username'];
        $fromName  = $smtp['from_name'] ?? 'AI Solution';

        $mail->setFrom($fromEmail, $fromName);
        $mail->addAddress($email, $name);
        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body    = $body;
        $mail->AltBody = $altBody;

        $mail->send();
    }

    private static function buildOtpHtml(string $name, string $otp): string {
        $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
        $safeOtp  = htmlspecialchars($otp, ENT_QUOTES, 'UTF-8');

        return "
            <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #ffffff;'>
                <div style='text-align: center; margin-bottom: 20px;'>
                    <h2 style='color: #4f46e5; margin: 0; font-size: 24px; font-weight: bold;'>AI Solution</h2>
                    <p style='color: #6b7280; font-size: 14px; margin-top: 5px;'>Sunderland Innovation &amp; Automation</p>
                </div>
                <hr style='border: 0; border-top: 1px solid #f3f4f6; margin-bottom: 20px;'>
                <p style='font-size: 16px; color: #374151;'>Hello <strong>{$safeName}</strong>,</p>
                <p style='font-size: 16px; color: #374151;'>Use this One-Time Password to complete sign-in. It expires in <strong>5 minutes</strong>.</p>
                <div style='background-color: #f5f3ff; text-align: center; padding: 20px; border-radius: 8px; margin: 25px 0; border: 1px solid #ddd6fe;'>
                    <span style='font-size: 36px; font-weight: bold; color: #4f46e5; letter-spacing: 6px; font-family: monospace;'>{$safeOtp}</span>
                </div>
                <p style='font-size: 14px; color: #6b7280; text-align: center;'>If you did not request this code, ignore this email.</p>
            </div>";
    }

    private static function appendLog(string $preferredFile, string $line): void {
        $dir = dirname($preferredFile);
        if (!is_dir($dir)) {
            @mkdir($dir, 0777, true);
        }

        if (@file_put_contents($preferredFile, $line, FILE_APPEND | LOCK_EX) !== false) {
            return;
        }

        // Fallback when Apache owns logs/ and CLI cannot write
        $fallback = sys_get_temp_dir() . '/' . basename($preferredFile);
        @file_put_contents($fallback, $line, FILE_APPEND | LOCK_EX);
    }

    private static function logOtp(array $config, string $email, string $name, string $otp): void {
        $logFile = $config['log_file'] ?? __DIR__ . '/../logs/otp.log';
        $line = '[' . date('Y-m-d H:i:s') . "] OTP for {$name} ({$email}): {$otp}\n";
        self::appendLog($logFile, $line);
    }

    private static function logMailError(array $config, string $email, string $message): void {
        $logFile = $config['error_log'] ?? __DIR__ . '/../logs/mail-error.log';
        $line = '[' . date('Y-m-d H:i:s') . "] To: {$email} | Error: {$message}\n";
        self::appendLog($logFile, $line);
    }

    /** Locate a CA bundle for TLS (Gmail SMTP) */
    private static function resolveCaBundle(): ?string {
        $candidates = [
            '/Applications/XAMPP/xamppfiles/etc/ssl/certs/cacert.pem',
            '/Applications/XAMPP/xamppfiles/etc/cacert.pem',
            '/etc/ssl/cert.pem',
            '/usr/local/etc/openssl@3/cert.pem',
            ini_get('openssl.cafile') ?: '',
        ];

        foreach ($candidates as $path) {
            if ($path && is_readable($path)) {
                return $path;
            }
        }

        return null;
    }
}
