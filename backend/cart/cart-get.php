<?php


$cart = $_SESSION['cart'] ?? [];

echo json_encode([
    "success" => true,
    "cart" => $cart
]);
?>