<?php


# Block if user_level is not 2
if (!isset($_SESSION["user"]) || $_SESSION["user"]["user_level"] != 2) {
    http_response_code(403);
    exit("Access denied");
}