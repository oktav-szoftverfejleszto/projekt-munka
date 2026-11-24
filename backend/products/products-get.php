<?php

require_once "../shared/database_connection.php";


$conn->set_charset("utf8");

$name = $_POST['name'] ?? '';  // ha a POST tömbben nincs name mező akkor legyen üres string a $name változó értéke
$short_description = $_POST['short_description'] ?? '';  // ha a POST tömbben nincs description mező akkor legyen üres string a $short_description változó értéke
$long_description = $_POST['long_description'] ?? '';  // ha a POST tömbben nincs description mező akkor legyen üres string a $long_description változó értéke
$cooling_capacity = $_POST['cooling_capacity'] ?? '';  // ha a POST tömbben nincs description mező akkor legyen üres string a $cooling_capacity változó értéke
$net_price = $_POST['net_price'] ?? '';  // ha a POST tömbben nincs description mező akkor legyen üres string a $net_price változó értéke



$sql = "select * from products where name like ? and short_description like ? and cast(cooling_capacity as char) like ? order by id asc";

$stmt = $conn->prepare($sql);
$name = "%" . $name . "%"; //benne van
//$name = $name . "%"; // így kezdődik
//$name = "%" . $name; // így végződik

$short_description = "%" . $short_description . "%"; //benne van
//$short_description = $short_description . "%"; // így kezdődik
//$short_description = "%" . $short_description; // így végződik

$cooling_capacity = "%" . $cooling_capacity . "%"; //benne van
//$cooling_capacity = $cooling_capacity . "%"; // így kezdődik
//$cooling_capacity = "%" . $cooling_capacity; // így végződik

/*
$long_description = "%" . $long_description . "%"; //benne van
//$long_description = $long_description . "%"; // így kezdődik
//$long_description = "%" . $long_description; // így végződik

$net_price = "%" . $net_price . "%"; //benne van
//$net_price = $net_price . "%"; // így kezdődik
//$net_price = "%" . $net_price; // így végződik
*/

$stmt->bind_param("sss", $name, $short_description, $cooling_capacity);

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
