<?php
// Sends all active products from the database to the website (js/app.js reads this).
// Each product is one row: [name, brand, category, price, old_price, stock, type, tags, image, code, views]
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=60');

$c = require __DIR__ . '/config.php';

try {
    $pdo = new PDO(
        "mysql:host={$c['host']};dbname={$c['db']};charset={$c['charset']}",
        $c['user'], $c['pass'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
    $sql = "SELECT name, brand, category, price, old_price, stock, type, tags, image, code, views
            FROM products WHERE active = 1 ORDER BY id";
    $rows = $pdo->query($sql)->fetchAll(PDO::FETCH_NUM);

    $out = array_map(function ($r) {
        return [$r[0], $r[1], $r[2], (float)$r[3], (float)$r[4], (int)$r[5],
                $r[6], $r[7], $r[8], (int)$r[9], (int)$r[10]];
    }, $rows);

    echo json_encode($out, JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    // The website then keeps showing the sample products from js/data.js
    http_response_code(500);
    echo json_encode(['error' => 'database error']);
}
