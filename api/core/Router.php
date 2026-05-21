<?php
// api/core/Router.php

class Router {
    private $routes = [];

    // Registers a route
    public function add($method, $path, $controllerAction) {
        $this->routes[] = [
            'method' => strtoupper($method),
            'path' => $path,
            'action' => $controllerAction
        ];
    }

    // Handles the request
    public function handle($requestUrl, $requestMethod) {
        // Strip out query parameters
        $parsedUrl = parse_url($requestUrl);
        $path = rtrim($parsedUrl['path'] ?? '', '/');
        if (empty($path)) {
            $path = '/';
        }
        
        $requestMethod = strtoupper($requestMethod);

        foreach ($this->routes as $route) {
            if ($route['method'] !== $requestMethod) {
                continue;
            }

            $routePath = rtrim($route['path'], '/');
            if (empty($routePath)) {
                $routePath = '/';
            }

            // 1. Exact match
            if ($routePath === $path) {
                $this->execute($route['action']);
                return;
            }

            // 2. Named parameter match (e.g., :id)
            $pattern = preg_replace('/:[a-zA-Z0-9_]+/', '([a-zA-Z0-9_-]+)', $routePath);
            $pattern = '#^' . $pattern . '$#';

            if (preg_match($pattern, $path, $matches)) {
                array_shift($matches); // Remove first match (entire pattern)
                $this->execute($route['action'], $matches);
                return;
            }
        }

        // Fallback for options CORS preflight
        if ($requestMethod === 'OPTIONS') {
            header("Access-Control-Allow-Origin: *");
            header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
            header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
            http_response_code(204);
            exit;
        }

        // Return 404
        header("Content-Type: application/json");
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => "Endpoint not found: {$requestMethod} {$path}"
        ]);
    }

    private function execute($action, $params = []) {
        list($controllerName, $methodName) = explode('@', $action);
        
        $controllerFile = __DIR__ . '/../controllers/' . $controllerName . '.php';
        if (file_exists($controllerFile)) {
            require_once $controllerFile;
            if (class_exists($controllerName)) {
                $controller = new $controllerName();
                call_user_func_array([$controller, $methodName], $params);
                return;
            }
        }
        
        header("Content-Type: application/json");
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => "Controller error: Class {$controllerName} or method {$methodName} not found."
        ]);
    }
}
