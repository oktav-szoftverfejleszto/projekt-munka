# Webshop project

## Előfeltételek

### WAMP

0. Miért?
    - Ahhoz, hogy a megírt kódok weblapként funkcionáljanak, valakinek futtatnia kell a php fájlokat, ő a becses nevén a webszerver
    - Ezt lehet sokféleképpen (apache server NASról, stb), de tudja a WAMP is lokálban, net nélkül.
1. Letöltés

    - <https://wampserver.aviatechno.net/>
    - Telepítés

2. Futtatás
    - Ő alapból készít egy webes platformot, onnan lehet hozzá mindent elérni: <http://localhost/>
    - Csomó mindent feltesz hozzá alapból, adatbáziskezelőből phpMyadmin és Adminer érhető el
3. VirtualHost
    - A WAMP alapból a c:\wamp64\www\ mappából tudja futtatni a fájlokat, ha nem ide akarod pakolni a fájlokat, hanem van egy dedikált _sourcecode vagy valami gitre szinkronizált mappád, akkor VirtualHost segítségével linkelhető a kettő
    - Add a Virtual Host -> name: amilyen néven a böngészőben szeretnél hivatkozni rá. Pl.: oktavkepzes -> <http://oktavkepzes>
    - Path: útvonal a mappádhoz: pl.: C:/sourcecode/oktav
    - Ezután kell egy DNS Restart (tray menü / tools / dns restart), és már él is a fenti útvonal

### Git

- Ipari standard verziókezelő, szépen követhető, hogy ki, mikor, mit módosított
- <https://git-scm.com/install/windows>
- Innentől VSCode-on belül működik az integráció, és a github repoval összekötve a verziókezelés is
- A kettőt összekötni a githubon belüli a `Code` / `Clone` / `HTTPS` paranccsal lehet. Ez a vágólapra másol egy url-t, amit a VSCode `Source Control` / `Clone Repository` gombjára felugró ablakban lehet megadni
- A program innentől összeköti a github repót a vscode lokál fájljaival, és követi a módosításokat.
- A WAMP-nál említett VirtualHost ilyenkor lehet érdekes

## Felépítés

- `backend`, `frontend`,`assets` és `database` főmappák, értelemszerű tartalommal

### Backend

- Almappákban az egyes komponensekhez tartozó crud függvények
- Mellette egy account_handling mappa, ami a `login` és `register` fájlokat tartalmazza
- A `Shared` mappa a közösen használt fájlokat tartalmazza, mint a mindenhol használt adatbázis kapcsolatokat (`database_connection.php`) és az "authozirációt" megvalósító `authorization.php` fájlt

### Frontend

- Alapvető felépítése:
  - `pages` mappa --> Az egyes komponensek .js, .html és .css fájlokkal
  - `shared` mappa --> A közösen használt komponensek, mint pl a `message_window`, illetve az újrahasznosított függvényeket tartalmazó `helper.js`
  - `index.php` --> Kezdőoldal, ami létrehozza a "menü" jellegű megjelenítést, a footert, illetve kezeli az egyes menüpontokhoz a hozzáférést
- Az egybegyúrt php fileok (amik magukban tartalmazzák a html és javascript kódookat is) inkább minden egyes page-hez dedikált .html, .js és .css file tartozik, ezek "betöltését" is az index.php végzi.
- Jelenleg létező oldalak és funkciójuk:
  - Login
    - Bejelentkezéshez
    - A webshop kezdőoldala
  - Registration
    - Regisztrációhoz
  - Users
    - User kezeléshez
    - Csak Admin jogkörrel érhető el
  - Products
    - Termékeket listázó oldal
    - Sikeres bejelentkezés után ide irányít az oldal
    - Lehetőség van a termék részleteit megnézni és azt kosárba tenni, illetve keresni
    - Admin jogkörrel termék szerkesztés és törlés is elérhető
  - Contact Form
    - A személyzettel való kapcsolatfelvételre szolgáló felület
    - Választható tematika és termék is
  - Contact Table
    - A beérkezett megkeresések listázására és kezelésére szolgáló felület
    - Csak Admin jogkörrel
  - Cart
    - A `Products` oldalon kosárba helyezett termékek összesítése
    - Lehetőség van a rendelést leadni és termékeket kivenni a kosárból
  - Orders
    - A beérkezett rendeléseket összesítő táblázat
    - Lehetőség van egyes rendeléseket törölni, illetve megoldani
    - Csak Admin jogkörrel

### Assets

- A productokhoz tartozó képeket tartalmazza
- Valószínűleg át lesz helyezve /frontendbe

### Database

- Tartalmaz egy aktuális database dumpot .sql formátumban

## TODO List

Hátralévő feladatok

- Feltölteni a webshopot tartalommal
  - Kép megjelenítés pl egy "details" gombbal
- Valami elfogadható dizájn adni neki
- Error handling
- Tesztek (ha kell a feladathoz?)
- Részletesebb dokumentáció?
- PPT ?
