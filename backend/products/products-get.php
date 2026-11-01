<?php

require_once "../shared/database_connection.php";
// require_once "../shared/auth_guard.php";

// requireLogin();


$conn->set_charset("utf8");

$name = $_POST['name'] ?? '';  // ha a POST tömbben nincs name mező akkor legyen üres string a $name változó értéke
$description = $_POST['description'] ?? '';  // ha a POST tömbben nincs description mező akkor legyen üres string a $description változó értéke


$sql = "select * from products where name like ? and description like ? order by id asc";

$stmt = $conn->prepare($sql);
$name = "%" . $name . "%"; //benne van
//$name = $name . "%"; // így kezdődik
//$name = "%" . $name; // így végződik

$description = "%" . $description . "%"; //benne van
//$description = $description . "%"; // így kezdődik
//$description = "%" . $description; // így végződik

$stmt->bind_param("ss", $name, $description);

$stmt->execute();
$result = $stmt->get_result();

$products = [];
while ($row = $result->fetch_assoc()) {
    $products[] = $row;
}

$stmt->close();
$conn->close();

header('Content-Type: application/json');
echo json_encode($products);
