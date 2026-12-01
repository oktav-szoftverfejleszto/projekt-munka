<?php

session_start();
require_once "../shared/user_authorization.php";

$cart = $_SESSION['cart'] ?? [];

echo json_encode([
    "success" => true,
    "cart" => $cart
]);
