<?php
// backend/api/data/sync.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

require_once __DIR__ . '/../../config/db.php';
require_once __DIR__ . '/../../config/jwt.php';

$auth   = requireAuth();
$userId = $auth['sub'];
$body   = getBody();

$cards        = json_encode($body['cards']        ?? []);
$transactions = json_encode($body['transactions'] ?? []);

$db   = getDB();
$stmt = $db->prepare('
    INSERT INTO user_data (user_id, cards_json, transactions_json, updated_at)
    VALUES (?, ?, ?, NOW())
    ON DUPLICATE KEY UPDATE
        cards_json        = VALUES(cards_json),
        transactions_json = VALUES(transactions_json),
        updated_at        = NOW()
');
$stmt->execute([$userId, $cards, $transactions]);

jsonResponse(['ok' => true]);
