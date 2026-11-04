<?php
session_start();

$product_id = $_POST['product_id'];



if (isset($_SESSION['cart'][$product_id])) {
    $_SESSION['cart'][$product_id]--;

    if ($_SESSION['cart'][$product_id] <= 0) {
        unset($_SESSION['cart'][$product_id]);
    }
}
exit;
