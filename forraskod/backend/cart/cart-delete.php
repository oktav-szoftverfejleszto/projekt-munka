<?php

session_start();
require_once "../shared/user_authorization.php";

unset($_SESSION['cart']);

echo json_encode([
    "success" => true
]);

exit;
