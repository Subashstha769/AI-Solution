<?php
// api/core/Controller.php

class Controller {
    
    // Outputs JSON response
    public function json($data, $statusCode = 200) {
        header("Content-Type: application/json; charset=utf-8");
        http_response_code($statusCode);
        echo json_encode($data);
        exit;
    }

    // Parses raw JSON request body
    public function getBody() {
        $raw = file_get_contents('php://input');
        $data = json_decode($raw, true);
        return $data ?? $_POST;
    }

    /**
     * Verifies a reCAPTCHA v3 token with Google's siteverify API.
     * @param string $token
     * @param string|null $expectedAction Optional action name to match (login, register, etc.)
     * @return array{ok: bool, message: string}
     */
    protected function verifyRecaptcha($token, $expectedAction = null) {
        if (empty($token) || !is_string($token)) {
            return [
                'ok' => false,
                'message' => 'Security verification missing. Please refresh the page and try again.'
            ];
        }

        $config = require __DIR__ . '/../config/keys.php';
        $secret = $config['recaptcha']['secret_key'];
        $minScore = $config['recaptcha']['min_score'] ?? 0.3;

        $response = $this->callRecaptchaSiteverify($secret, $token);

        if ($response === null) {
            return [
                'ok' => false,
                'message' => 'Unable to reach security verification service. Please try again shortly.'
            ];
        }

        if (!isset($response['success']) || $response['success'] !== true) {
            $codes = $response['error-codes'] ?? [];
            $message = $this->recaptchaErrorMessage($codes);
            return ['ok' => false, 'message' => $message];
        }

        // v3: validate score when present
        if (isset($response['score']) && (float) $response['score'] < $minScore) {
            return [
                'ok' => false,
                'message' => 'Security check flagged unusual activity. Please try again.'
            ];
        }

        // v3: validate action when expected
        if ($expectedAction !== null && isset($response['action']) && $response['action'] !== $expectedAction) {
            return [
                'ok' => false,
                'message' => 'Security verification mismatch. Please refresh and try again.'
            ];
        }

        return ['ok' => true, 'message' => ''];
    }

    /** Call Google siteverify via cURL (fallback: file_get_contents) */
    private function callRecaptchaSiteverify($secret, $token) {
        $postFields = http_build_query([
            'secret'   => $secret,
            'response' => $token,
            'remoteip' => $_SERVER['REMOTE_ADDR'] ?? ''
        ]);

        if (function_exists('curl_init')) {
            $ch = curl_init('https://www.google.com/recaptcha/api/siteverify');
            curl_setopt_array($ch, [
                CURLOPT_POST           => true,
                CURLOPT_POSTFIELDS     => $postFields,
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_TIMEOUT        => 10,
                CURLOPT_SSL_VERIFYPEER => true,
            ]);
            $result = curl_exec($ch);
            curl_close($ch);

            if ($result !== false) {
                return json_decode($result, true);
            }
        }

        $options = [
            'http' => [
                'header'  => "Content-type: application/x-www-form-urlencoded\r\n",
                'method'  => 'POST',
                'content' => $postFields,
                'timeout' => 10
            ]
        ];
        $context = stream_context_create($options);
        $result = @file_get_contents('https://www.google.com/recaptcha/api/siteverify', false, $context);

        if ($result === false) {
            return null;
        }

        return json_decode($result, true);
    }

    /** Map Google error codes to user-friendly messages */
    private function recaptchaErrorMessage(array $codes) {
        if (in_array('timeout-or-duplicate', $codes, true)) {
            return 'Security token expired. Please refresh the page and submit again.';
        }
        if (in_array('invalid-input-secret', $codes, true) || in_array('missing-input-secret', $codes, true)) {
            return 'Server security configuration error. Please contact support.';
        }
        if (in_array('invalid-input-response', $codes, true) || in_array('missing-input-response', $codes, true)) {
            return 'Security verification failed. Please refresh the page and try again.';
        }
        if (in_array('bad-request', $codes, true)) {
            return 'Invalid security request. Please try again.';
        }
        return 'reCAPTCHA verification failed. Please refresh and try again.';
    }

    // Basic session validation helper for regular users
    protected function requireAuth() {
        if (!isset($_SESSION['user_id'])) {
            $this->json([
                'success' => false,
                'message' => 'Unauthorized: Please log in.'
            ], 401);
        }
    }

    // Strict administrator validation rule
    protected function requireAdmin() {
        $this->requireAuth();
        
        $config = require __DIR__ . '/../config/keys.php';
        $adminEmail = $config['admin']['email'];

        if ($_SESSION['user_email'] !== $adminEmail || $_SESSION['user_role'] !== 'admin') {
            $this->json([
                'success' => false,
                'message' => 'Forbidden: Restrictive admin access rule. Access denied.'
            ], 403);
        }
    }
}
