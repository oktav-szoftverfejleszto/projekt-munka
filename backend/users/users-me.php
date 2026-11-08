<?php
header("Content-Type: application/json; charset=utf-8");

session_start();

if (!isset($_SESSION["user"])) {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "Not logged in"
    ]);

    exit();
}

echo json_encode([
    "success" => true,
    "user" => [
        "id" => $_SESSION["user"]["id"],
        "name" => $_SESSION["user"]["name"],
        "email" => $_SESSION["user"]["email"],
        "user_level" => $_SESSION["user"]["user_level"]
    ]
]);
