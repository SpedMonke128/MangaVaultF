# Manga Vault prototype

Open `index.html` in a browser. No build step or server needed.

Demo account: click **Sign In → Use demo account** (includes the admin tools).
You can also create your own account. Accounts stay in your browser, with passwords saved only as salted hashes.
This is prototype sign-in, not secure server authentication. There is no password reset. To reset everything, clear site data.

Files: `index.html`, `css/styles.css`, `js/data.js` (first 16 series), `js/more-titles.js` (295 titles added from MyAnimeList, WEBTOON, Tapas and MANGA Plus), `js/art.js` (cover illustrations), `js/app.js` (logic).

Cover images: list your files in `COVERS` in `js/data.js`, or upload one per title on the admin page.

Added titles have no summaries yet and use 10 sample chapters; each one's page says which details are sample values.

Summaries for the first 16 are short spoiler-free descriptions written for this prototype. Three are still placeholders (see `UNCONFIRMED` in `js/data.js`).
