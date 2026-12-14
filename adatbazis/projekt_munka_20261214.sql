-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Dec 14, 2026 at 03:25 PM
-- Server version: 8.4.7
-- PHP Version: 8.3.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `projekt_munka`
--

-- --------------------------------------------------------

--
-- Table structure for table `contacts`
--

DROP TABLE IF EXISTS `contacts`;
CREATE TABLE IF NOT EXISTS `contacts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `user_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_email` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `topic` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `product_id` int DEFAULT NULL,
  `message` varchar(1024) COLLATE utf8mb4_unicode_ci NOT NULL,
  `handled_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `product_id` (`product_id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contacts`
--

INSERT INTO `contacts` (`id`, `user_id`, `user_name`, `user_email`, `topic`, `product_id`, `message`, `handled_at`) VALUES
(14, NULL, 'Teszt Elek', 'teszt.elek@email.com', 'installation', NULL, 'felének a negyedébű mennyit engedsz teso', NULL),
(15, 4, 'Teszt User', 'teszt.user@email.com', 'product', 4, 'van kékben?', '2026-11-28 15:28:05'),
(23, NULL, 'Alapos Aladár', 'alapos.aladar@email.com', 'general', NULL, '?', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
CREATE TABLE IF NOT EXISTS `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `product_id` int NOT NULL,
  `quantity` int UNSIGNED NOT NULL,
  `total_price` int UNSIGNED NOT NULL COMMENT 'HUF',
  `user_id` int NOT NULL COMMENT 'buyer',
  `date` timestamp NOT NULL,
  `processed` tinyint(1) NOT NULL,
  `processed_at` timestamp NULL DEFAULT NULL,
  `processed_by` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `product_id` (`product_id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `product_id`, `quantity`, `total_price`, `user_id`, `date`, `processed`, `processed_at`, `processed_by`) VALUES
(12, 1, 3, 370368, 5, '2026-11-23 17:59:24', 0, NULL, 0),
(13, 3, 2, 202404, 5, '2026-11-23 17:59:24', 1, '2026-11-23 18:00:47', 5),
(15, 3, 1, 196693, 5, '2026-11-25 18:12:17', 1, '2026-11-25 18:17:01', 5),
(17, 1, 1, 207008, 4, '2026-12-14 15:00:59', 0, NULL, 0),
(18, 3, 1, 196693, 4, '2026-12-14 15:00:59', 0, NULL, 0);

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
CREATE TABLE IF NOT EXISTS `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `picpath` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `short_description` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `long_description` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `cooling_capacity` int UNSIGNED NOT NULL,
  `net_price` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `picpath`, `short_description`, `long_description`, `cooling_capacity`, `net_price`) VALUES
(1, 'Gree Comfort Pro 3,5kW', 'GREE_COMFORT_PRO.jpg', 'A Comfort Pro szintet lépett a népszerű Comfort X-hez képest a gyár legújabb fejlesztései révén: a légkondicionáló még csendesebb kül- és beltéri egységet kapott, továbbá fűtésben is minden eddiginél energiahatékonyabbá vált. A legmodernebb professzionális megoldások és a teljeskörű téliesített felszereltség biztosítják az otthon nyugalmát.', 'Ezek a modellek kompresszor karter- és csepptálca fűtéssel rendelkeznek, melynek köszönhetően -25°C-os külső hőmérsékletig garantált a fűtés. A kültéri csepptálca fűtés biztosítja, hogy a leolvasztások alkalmával keletkező kondenzvíz ne képezzen jegesedést, megnövelve ezzel az üzembiztonságot télen. A kompresszor karterfűtés még a legnagyobb hidegekben is szavatolja a kompresszorolaj megfelelő kenését induláskor, ezáltal jelentősen növeli a kompresszor élettartamát.  Wi-Fi (2,4 GHz) vezérlés, 3D légáram, Cold plasma szűrő, Távirányítóba integrált hőmérő (I FEEL), 8°C-os temperálás, Extra csendes kialakítás, Fűtés -25°C külső hőmérsékletig, Kompresszor karter és csepptálca fűtés', 3500, 207008),
(3, 'Gree Comfort Pro 2,7kW', 'GREE_COMFORT_PRO.jpg', 'A Comfort Pro szintet lépett a népszerű Comfort X-hez képest a gyár legújabb fejlesztései révén: a légkondicionáló még csendesebb kül- és beltéri egységet kapott, továbbá fűtésben is minden eddiginél energiahatékonyabbá vált. A legmodernebb professzionális megoldások és a teljeskörű téliesített felszereltség biztosítják az otthon nyugalmát.', 'Ezek a modellek kompresszor karter- és csepptálca fűtéssel rendelkeznek, melynek köszönhetően -25°C-os külső hőmérsékletig garantált a fűtés. A kültéri csepptálca fűtés biztosítja, hogy a leolvasztások alkalmával keletkező kondenzvíz ne képezzen jegesedést, megnövelve ezzel az üzembiztonságot télen. A kompresszor karterfűtés még a legnagyobb hidegekben is szavatolja a kompresszorolaj megfelelő kenését induláskor, ezáltal jelentősen növeli a kompresszor élettartamát.  Wi-Fi (2,4 GHz) vezérlés, 3D légáram, Cold plasma szűrő, Távirányítóba integrált hőmérő (I FEEL), 8°C-os temperálás, Extra csendes kialakítás, Fűtés -25°C külső hőmérsékletig, Kompresszor karter és csepptálca fűtés', 2700, 196693),
(4, 'Gree Pulse Pro 3,5kW', 'GREE_PULSE_PRO', 'A GREE PULSE PRO modern, inverteres oldalfali klímaberendezés, amely energiahatékony hűtést, átmeneti időszakban fűtést és számos kényelmi funkciót kínál. A készülék 3,51 kW névleges hűtő- és 3,81 kW fűtőteljesítményű, A++ hűtési és A+ fűtési energiaosztályú, korszerű R32 hűtőközeggel működik. A beépített Wi-Fi, a 3D légáramlás, a Cold Plasma szűrő, az I FEEL funkció és a 8 °C-os temperálás kényelmes használatot biztosítanak. Kompakt, matt fehér kialakítása és csendes működése révén lakó- és irodahelyiségek', '', 3500, 171575),
(5, 'Gree Pulse Pro 2,5kW', 'GREE_PULSE_PRO', 'A GREE PULSE PRO modern, inverteres oldalfali klímaberendezés, amely energiahatékony hűtést, átmeneti időszakban fűtést és számos kényelmi funkciót kínál. A készülék 3,51 kW névleges hűtő- és 3,81 kW fűtőteljesítményű, A++ hűtési és A+ fűtési energiaosztályú, korszerű R32 hűtőközeggel működik. A beépített Wi-Fi, a 3D légáramlás, a Cold Plasma szűrő, az I FEEL funkció és a 8 °C-os temperálás kényelmes használatot biztosítanak. Kompakt, matt fehér kialakítása és csendes működése révén lakó- és irodahelyiségek', '', 2500, 161339),
(6, 'Midea Xtreme Save Pro 3,5kW', 'MIDEA_XTREME_SAVE_PRO.jpg', 'Wifi vezérlés Csepptálca fűtés Karterfűtés 4 irányú légáram Vészhelyzeti üzemmód Lágy légáram funkció Eco mód (25 %) 5 fokozatú kültéri ventillátor Follow me funkció Alvás automata funkció 1W készenléti üzemmód 2 irányú csőcsatlakozás Automatikus újraindulás Időzítő funkció Lamella memória funkció Hűtőközeg-szivárgás észlelés funkció Gold Fin hőcserélőbevonat Turbo üzemmód 8C-os temperáló fűtés UV-C fény fertőtlenítő', '', 3500, 244016),
(7, 'Midea Xtreme Save Pro 2,6kW', 'MIDEA_XTREME_SAVE_PRO.jpg', 'Wifi vezérlés Csepptálca fűtés Karterfűtés 4 irányú légáram Vészhelyzeti üzemmód Lágy légáram funkció Eco mód (25 %) 5 fokozatú kültéri ventillátor Follow me funkció Alvás automata funkció 1W készenléti üzemmód 2 irányú csőcsatlakozás Automatikus újraindulás Időzítő funkció Lamella memória funkció Hűtőközeg-szivárgás észlelés funkció Gold Fin hőcserélőbevonat Turbo üzemmód 8C-os temperáló fűtés UV-C fény fertőtlenítő', '', 2600, 236142),
(8, 'Midea Xtreme Save 3,5kW', 'MIDEA_XTREME_SAVE.jpg', 'Wifi vezérlés Csepptálca fűtés Karterfűtés 4 irányú légáram Vészhelyzeti üzemmód Lágy légáram funkció Eco mód (25 %) 5 fokozatú kültéri ventillátor Follow me funkció Alvás automata funkció 1W készenléti üzemmód 2 irányú csőcsatlakozás Automatikus újraindulás Időzítő funkció Lamella memória funkció Hűtőközeg-szivárgás észlelés funkció Gold Fin hőcserélőbevonat Turbo üzemmód 8C-os temperáló fűtés UV-C fény fertőtlenítő', '', 3500, 179646),
(9, 'Midea Xtreme Save 3,5kW', 'MIDEA_XTREME_SAVE.jpg', 'Automatikus újraindulás Lamella memória funkció 1W készenléti üzemmód 4 irányú légáram Turbo üzemmód Alvás automata funkció Follow me funkció Vészhelyzeti üzemmód 8C -os temperáló fűtés Időzítő funkció 5 fokozatú kültéri ventillátor Golden Fin Lágy légáram funkció Csepptálca fűté Gyári Wifi vezérlés Hűtőközeg-szivárgás észlelés funkció Karterfűtés Eco mód (25 %) 2 irányú csőcsatlakozás Opcionális multi function board', '', 2600, 171772);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `pw_show` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pw_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_level` int UNSIGNED NOT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  `name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `pw_show`, `pw_hash`, `user_level`, `deleted_at`, `name`) VALUES
(1, 'a@b.c', 'alma', 'cf43e029efe6476e1f7f84691f89c876818610c2eaeaeb881103790a48745b82', 1, '2026-11-28 16:06:26', 'bela'),
(2, 'b@b.c', 'bb', '3b64db95cb55c763391c707108489ae18b4112d783300de38e033b4c98c3deaf', 0, NULL, 'pisti'),
(3, 'c@b.c', 'kuka', 'dd4963ab9570256e0e6aa657c07c8b6d0872ddb18792bcfb7e004ea2ddd492d2', 2, '2026-11-28 15:56:32', 'aladar'),
(4, 'teszt.user@email.com', 'alma', 'cf43e029efe6476e1f7f84691f89c876818610c2eaeaeb881103790a48745b82', 1, NULL, 'Teszt User'),
(5, 'teszt.admin@email.com', 'alma', 'cf43e029efe6476e1f7f84691f89c876818610c2eaeaeb881103790a48745b82', 2, NULL, 'Teszt Admin'),
(6, 'aa@bb.cc', 'alma', 'cf43e029efe6476e1f7f84691f89c876818610c2eaeaeb881103790a48745b82', 0, '2026-11-08 16:36:15', 'aaa'),
(8, 'etalon.elemer@email.com', 'Elemer01!', 'efddebae773ebad98e0cbfb9859d51d81e2e56780f33d078f0ac7ad2be1dcd20', 0, NULL, 'Etalon Elemér'),
(10, 'kala.pal@email.com', 'pali01', '706f39e7ab75f0808e05cee7238f41c76470d311e3d40a764afe82fe14e75a52', 0, NULL, 'Kala Pál');

--
-- Constraints for dumped tables
--

--
-- Constraints for table `contacts`
--
ALTER TABLE `contacts`
  ADD CONSTRAINT `contacts_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `contacts_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
