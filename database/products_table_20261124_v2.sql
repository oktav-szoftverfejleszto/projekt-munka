-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Nov 24, 2026 at 11:04 AM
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
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
CREATE TABLE IF NOT EXISTS `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `picpath` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `short_description` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `long_description` varchar(1024) COLLATE utf8mb4_unicode_ci NOT NULL,
  `cooling_capacity` int UNSIGNED NOT NULL,
  `net_price` int UNSIGNED NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
