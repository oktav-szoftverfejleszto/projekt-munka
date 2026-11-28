<?php

# Block if user_level is not 2 (not admin)
if (!isset($_SESSION["user"]) || (int)$_SESSION["user"]["user_level"] !== 2) {
    http_response_code(403);
    exit("Access denied");
}
