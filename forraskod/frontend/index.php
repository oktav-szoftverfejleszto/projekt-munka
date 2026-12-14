<?php
$pages = [
    'login' => [
        'html' => 'pages/login/login.html',
        'css'  => 'pages/login/login.css',
        'js'   => 'pages/login/login.js'
    ],
    'registration' => [
        'html' => 'pages/registration/registration.html',
        'css'  => 'pages/registration/registration.css',
        'js'   => 'pages/registration/registration.js'
    ],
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
    'cart' => [
        'html' => 'pages/cart/cart.html',
        'css'  => 'pages/cart/cart.css',
        'js'   => 'pages/cart/cart.js'
    ],
    'orders' => [
        'html' => 'pages/orders/orders.html',
        'css'  => 'pages/orders/orders.css',
        'js'   => 'pages/orders/orders.js'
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

session_start();
$userLevel = $_SESSION["user"]["user_level"] ?? 0;

if (!array_key_exists($page, $pages)) {
    $page = 'products';
}

$currentPage = $pages[$page];
?>

<!DOCTYPE html>
<html lang="hu">

<head>
    <meta charset="UTF-8">
    <title>ACES Solution Kft.</title>

    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="../frontend/shared/message_window.css">
    <link rel="stylesheet" href="../frontend/shared/toast_message.css">
    <link rel="stylesheet" href="<?= htmlspecialchars($currentPage['css']) ?>">
    <link rel="icon" type="image/x-icon" href="../assets/favicon.ico">
</head>

<body>

    <div class="page">
        <header class="navbar">
            <div class="logo">
                <img src="../assets/logo_feher-sarga.png" alt="ACES Solution">
            </div>

            <?php if ($page !== 'login' && $page !== 'registration') : ?>
                <button
                    class="hamburger"
                    id="hamburger"
                    type="button"
                    aria-label="Menü megnyitása"
                    aria-expanded="false"
                    aria-controls="navbarMenu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <nav id="navbarMenu">
                    <a href="?page=products">Termékek</a>
                    <a href="?page=contact-form">Kapcsolat</a>

                    <?php if ($userLevel === 0) : ?>
                        <a href="?page=login">Bejelentkezés</a>
                        <a href="?page=registration">Regisztráció</a>
                    <?php endif; ?>

                    <?php if ($userLevel === 1) : ?>
                        <a href="?page=cart">Kosár <span id="cart-count"></span></a>
                    <?php endif; ?>

                    <?php if ($userLevel >= 2) : ?>
                        <a href="?page=users">Felhasználók</a>
                        <a href="?page=orders">Rendelések</a>
                        <a href="?page=contact-table">Kapcsolat Tábla</a>
                    <?php endif; ?>

                    <?php if ($userLevel > 0) : ?>
                        <a href="#" id="logoutBtn">Kijelentkezés</a>
                    <?php endif; ?>
                </nav>
            <?php endif; ?>
        </header>

        <main>
            <?php
            readfile(__DIR__ . '/' . $currentPage['html']);
            ?>
        </main>

        <div id="messageWindow" class="message-window"></div>

        <footer class="footer">
            <span>© 2026 ACES Solution Kft.</span>
            <span>Minden jog fenntartva.</span>
        </footer>

    </div>

    <script type="module" src="../frontend/shared/logout.js"></script>
    <script type="module" src="../frontend/shared/message_window.js"></script>
    <script type="module" src="<?= htmlspecialchars($currentPage['js']) ?>"></script>
    <script type="module" src="../frontend/shared/cart_count.js"></script>
    <script type="module" src="../frontend/shared/navbar.js"></script>

</body>

</html>