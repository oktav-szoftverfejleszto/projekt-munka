<?php

$product_id = $_POST['product_id'];

session_start();
require_once "../shared/user_authorization.php";

if (!isset($_SESSION['cart'])) {
    $_SESSION['cart'] = [];
}

// If product already exists, increase quantity
if (isset($_SESSION['cart'][$product_id])) {
    $_SESSION['cart'][$product_id]++;
} else {
    $_SESSION['cart'][$product_id] = 1;
}

exit;


