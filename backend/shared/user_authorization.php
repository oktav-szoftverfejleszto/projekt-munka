<?php

# Block if user is not logged in
if (!isset($_SESSION["user"]) || (int)$_SESSION["user"]["user_level"] < 1) {
    http_response_code(401);
    exit("Authentication required");
}