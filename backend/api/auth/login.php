<?php
// backend/api/auth/login.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') errorResponse('Método no permitido', 405);

$body     = getBody();
$email    = strtolower(trim($body['email'] ?? ''));
$password = $body['password'] ?? '';

if (!$email || !$password) errorResponse('Correo y contraseña son requeridos');

$db   = getDB();
$stmt = $db->prepare('SELECT id, name, email, password_hash FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    errorResponse('Correo o contraseña incorrectos', 401);
}

$token = createJWT(['sub' => $user['id'], 'email' => $user['email']]);

jsonResponse([
    'user'  => ['id' => $user['id'], 'name' => $user['name'], 'email' => $user['email']],
    'token' => $token,
]);
