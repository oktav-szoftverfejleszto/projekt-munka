-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Nov 08, 2026 at 04:54 PM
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
  `user_id` int NOT NULL,
  `topic` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `product_id` int NOT NULL,
  `message` varchar(1024) COLLATE utf8mb4_unicode_ci NOT NULL,
  `handled_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contacts`
--

INSERT INTO `contacts` (`id`, `user_id`, `topic`, `product_id`, `message`, `handled_at`) VALUES
(1, 1, 'installation', 0, 'miezte?', '2026-11-04 18:28:40'),
(2, 1, 'product', 0, 'kiezte?', NULL),
(3, 1, 'product', 0, 'kiezte?', NULL),
(4, 1, 'product', 1, 'kiezte?', NULL),
(5, 1, 'product', 3, 'ezmiez', NULL),
(6, 1, 'product', 3, 'ezmiezte', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
CREATE TABLE IF NOT EXISTS `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `product_id` int UNSIGNED NOT NULL,
  `quantity` int UNSIGNED NOT NULL,
  `user_id` int UNSIGNED NOT NULL COMMENT 'buyer',
  `date` timestamp NOT NULL,
  `processed` tinyint(1) NOT NULL,
  `processed_at` timestamp NULL DEFAULT NULL,
  `processed_by` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `product_id`, `quantity`, `user_id`, `date`, `processed`, `processed_at`, `processed_by`) VALUES
(5, 3, 5, 1, '2026-11-08 16:12:29', 0, NULL, 0),
(4, 1, 4, 1, '2026-11-08 16:12:29', 0, NULL, 0),
(3, 1, 4, 1, '2026-11-05 18:11:44', 1, '2026-11-07 15:48:30', 1);

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
CREATE TABLE IF NOT EXISTS `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `picpath` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(1024) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `picpath`, `description`) VALUES
(1, 'A', 'asdasd.jpg', 'aaaaaaabbc'),
(3, 'awd', 'awd', 'awd');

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
) ENGINE=MyISAM AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `pw_show`, `pw_hash`, `user_level`, `deleted_at`, `name`) VALUES
(1, 'a@b.c', 'alma', 'cf43e029efe6476e1f7f84691f89c876818610c2eaeaeb881103790a48745b82', 1, NULL, 'bela'),
(2, 'b@b.c', 'bb', '3b64db95cb55c763391c707108489ae18b4112d783300de38e033b4c98c3deaf', 0, NULL, 'pisti'),
(3, 'c@b.c', 'kuka', 'dd4963ab9570256e0e6aa657c07c8b6d0872ddb18792bcfb7e004ea2ddd492d2', 2, NULL, 'aladar'),
(4, 'teszt.user@email.com', 'alma', 'cf43e029efe6476e1f7f84691f89c876818610c2eaeaeb881103790a48745b82', 1, NULL, 'Teszt User'),
(5, 'teszt.admin@email.com', 'alma', 'cf43e029efe6476e1f7f84691f89c876818610c2eaeaeb881103790a48745b82', 2, NULL, 'Teszt Admin'),
(6, 'aa@bb.cc', 'alma', 'cf43e029efe6476e1f7f84691f89c876818610c2eaeaeb881103790a48745b82', 0, '2026-11-08 16:36:15', 'aaa');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
