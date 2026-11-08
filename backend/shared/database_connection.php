<?php

$host = "localhost";
$dbname = "projekt_munka";
$username = "tomi";
$password = "tomi";
$port = 3306;


if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$conn = new mysqli($host, $username, $password, $dbname, $port);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8");
