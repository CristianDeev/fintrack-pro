<?php
// backend/api/auth/register.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') errorResponse('Método no permitido', 405);

$body = getBody();
$name     = trim($body['name'] ?? '');
$email    = strtolower(trim($body['email'] ?? ''));
$password = $body['password'] ?? '';

// Validaciones
if (!$name)                        errorResponse('El nombre es requerido');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) errorResponse('Correo inválido');
if (strlen($password) < 6)         errorResponse('La contraseña debe tener al menos 6 caracteres');

$db = getDB();

// Verificar email único
$stmt = $db->prepare('SELECT id FROM users WHERE email = ?');
$stmt->execute([$email]);
if ($stmt->fetch()) errorResponse('Este correo ya está registrado');

// Insertar usuario
$hash = password_hash($password, PASSWORD_BCRYPT);
$stmt = $db->prepare('INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, NOW())');
$stmt->execute([$name, $email, $hash]);
$userId = $db->lastInsertId();

// Insertar datos vacíos iniciales
$stmt = $db->prepare('INSERT INTO user_data (user_id, cards_json, transactions_json, updated_at) VALUES (?, ?, ?, NOW())');
$defaultCards = json_encode([
    ['id'=>'nequi','name'=>'Nequi','color'=>'#7c3aed','cssClass'=>'card-nequi','icon'=>'💜','balance'=>0],
    ['id'=>'bancolombia','name'=>'Bancolombia','color'=>'#1d4ed8','cssClass'=>'card-bancolombia','icon'=>'🔵','balance'=>0],
    ['id'=>'mio','name'=>'MIO','color'=>'#d97706','cssClass'=>'card-mio','icon'=>'🟠','balance'=>0],
]);
$stmt->execute([$userId, $defaultCards, '[]']);

$token = createJWT(['sub' => $userId, 'email' => $email]);

jsonResponse([
    'user'  => ['id' => $userId, 'name' => $name, 'email' => $email],
    'token' => $token,
]);
