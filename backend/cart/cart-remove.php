<?php

session_start();
require_once "../shared/user_authorization.php";

$product_id = $_POST['product_id'];

if (isset($_SESSION['cart'][$product_id])) {
    unset($_SESSION['cart'][$product_id]);
}
exit;
