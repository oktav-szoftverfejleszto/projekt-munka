<?php
header("Content-Type: application/json; charset=utf-8");

session_start();

if (!isset($_SESSION["user"])) {
    echo json_encode([
        "success" => true,
        "logged_in" => false,
        "user" => [
            "user_level" => 0
        ]
    ]);

    exit();
}

echo json_encode([
    "success" => true,
    "logged_in" => true,
    "user" => [
        "id" => $_SESSION["user"]["id"],
        "name" => $_SESSION["user"]["name"],
        "email" => $_SESSION["user"]["email"],
        "user_level" => $_SESSION["user"]["user_level"]
    ]
]);
