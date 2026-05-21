<?php
// api/config/mail.php — base mail settings (override via mail.local.php)

return [
    'smtp' => [
        'host'       => 'smtp.gmail.com',
        'auth'       => true,
        'username'   => 'subashstha769@gmail.com',
        'password'   => '', // Set in api/config/mail.local.php (see mail.local.php.example)
        'secure'     => 'tls',
        'port'       => 587,
        'from_email' => 'subashstha769@gmail.com',
        'from_name'  => 'AI Solution',
    ],
    'log_fallback' => true,
    'log_file'     => __DIR__ . '/../logs/otp.log',
    'error_log'    => __DIR__ . '/../logs/mail-error.log',
];
