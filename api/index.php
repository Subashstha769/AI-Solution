<?php
// api/index.php

require_once __DIR__ . '/core/Cors.php';
Cors::apply();

// Session start with security settings
if (session_status() == PHP_SESSION_NONE) {
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'httponly' => true,
        'secure' => isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on',
        'samesite' => 'Lax'
    ]);
    session_start();
}

// 3. Autoload Core MVC Framework files
require_once __DIR__ . '/core/Database.php';
require_once __DIR__ . '/core/Router.php';
require_once __DIR__ . '/core/Controller.php';
require_once __DIR__ . '/core/Model.php';

// 4. Initialize Router
$router = new Router();

// 5. Register Routes

// --- Auth Routes ---
$router->add('POST', '/register', 'AuthController@register');
$router->add('POST', '/login', 'AuthController@login');
$router->add('POST', '/verify-otp', 'AuthController@verifyOtp');
$router->add('POST', '/resend-otp', 'AuthController@resendOtp');
$router->add('POST', '/logout', 'AuthController@logout');
$router->add('GET', '/me', 'AuthController@me');
$router->add('POST', '/admin/login', 'AuthController@adminLogin');

// --- Inquiry Routes ---
$router->add('POST', '/inquiries', 'InquiryController@submit');
$router->add('GET', '/my/inquiries', 'InquiryController@myInquiries');
$router->add('PUT', '/my/inquiries/:id', 'InquiryController@update');
$router->add('DELETE', '/my/inquiries/:id', 'InquiryController@delete');
$router->add('GET', '/admin/inquiries', 'InquiryController@list');
$router->add('PUT', '/admin/inquiries/:id', 'InquiryController@updateStatus');
$router->add('DELETE', '/admin/inquiries/:id', 'InquiryController@deleteByAdmin');
$router->add('GET', '/admin/dashboard-stats', 'InquiryController@stats');

// --- Event Routes ---
$router->add('GET', '/events', 'EventController@list');
$router->add('POST', '/admin/events', 'EventController@create');
$router->add('PUT', '/admin/events/:id', 'EventController@update');
$router->add('POST', '/admin/events/:id', 'EventController@update');
$router->add('DELETE', '/admin/events/:id', 'EventController@delete');

// --- Gallery Routes ---
$router->add('GET', '/gallery', 'GalleryController@list');
$router->add('POST', '/admin/gallery', 'GalleryController@upload');
$router->add('DELETE', '/admin/gallery/:id', 'GalleryController@delete');

// --- User Routes (Admin list & delete) ---
$router->add('GET', '/admin/users', 'UserController@list');
$router->add('DELETE', '/admin/users/:id', 'UserController@delete');

// 6. Resolve Path & Execute routing
$url = '/' . ($_GET['url'] ?? '');
$method = $_SERVER['REQUEST_METHOD'];

$router->handle($url, $method);
