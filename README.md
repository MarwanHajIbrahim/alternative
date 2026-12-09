# Living Smart — alternative

Wersja Living Smart z interaktywną sceną oświetlenia dostępna pod [adresem GitHub Pages](https://marwanhajibrahim.github.io/alternative/).

## Uruchomienie lokalne

```sh
npm ci
npm run dev
```

Otwórz `http://localhost:3000/alternative/`.

## Publikacja

Uruchom `npm run build`, a następnie zastąp zawartość katalogu `docs` plikami z `out`, pomijając `api` i `.htaccess`. Zachowaj pusty plik `docs/.nojekyll`, aby GitHub Pages udostępniał katalog `_next`. Publikacja korzysta z gałęzi `main` i katalogu `/docs`.

GitHub Pages udostępnia stronę główną i kreator wyceny. Na GitHub Pages oba formularze przygotowują wiadomość do wysłania w programie pocztowym użytkownika. Na hostingu obsługującym PHP korzystają z plików w public/api.
