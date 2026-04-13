<?php
// backend/api/data/load.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: GET, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';

$auth   = requireAuth();
$userId = $auth['sub'];

$db   = getDB();
$stmt = $db->prepare('SELECT cards_json, transactions_json FROM user_data WHERE user_id = ?');
$stmt->execute([$userId]);
$row = $stmt->fetch();

if (!$row) jsonResponse(['cards' => [], 'transactions' => []]);

jsonResponse([
    'cards'        => json_decode($row['cards_json'],        true) ?? [],
    'transactions' => json_decode($row['transactions_json'], true) ?? [],
]);
