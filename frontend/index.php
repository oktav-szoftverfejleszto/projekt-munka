<?php
$pages = [
    'products' => [
        'html' => 'pages/products/products.html',
        'css'  => 'pages/products/products.css',
        'js'   => 'pages/products/products.js'
    ],
    'users' => [
        'html' => 'pages/users/users.html',
        'css'  => 'pages/users/users.css',
        'js'   => 'pages/users/users.js'
    ],
    'contact-table' => [
        'html' => 'pages/contact/table/contact-table.html',
        'css'  => 'pages/contact/table/contact-table.css',
        'js'   => 'pages/contact/table/contact-table.js'
    ],
    'contact-form' => [
        'html' => 'pages/contact/form/contact-form.html',
        'css'  => 'pages/contact/form/contact-form.css',
        'js'   => 'pages/contact/form/contact-form.js'
    ]
];

$page = $_GET['page'] ?? 'products';

if (!array_key_exists($page, $pages)) {
    $page = 'products';
}

$currentPage = $pages[$page];
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>My Website</title>

    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="<?= htmlspecialchars($currentPage['css']) ?>">
</head>

<body>

    <header class="navbar">
        <div class="logo">
            My Website
        </div>

        <nav>
            <a href="?page=products">Products</a>
            <a href="?page=users">Users</a>
            <a href="?page=contact-table">Contact Table</a>
            <a href="?page=contact-form">Contact Us</a>
        </nav>
    </header>

    <main>
        <?php
        readfile(__DIR__ . '/' . $currentPage['html']);
        ?>
    </main>

    <footer class="footer">
        <span>© 2026 My Website</span>
        <span>All rights reserved.</span>
    </footer>

    <script type="module" src="<?= htmlspecialchars($currentPage['js']) ?>"></script>

</body>

</html>