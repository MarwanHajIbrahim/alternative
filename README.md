# Living Smart — alternative

Kopia strony Living Smart działająca pod [adresem GitHub Pages](https://marwanhajibrahim.github.io/alternative/).

## Uruchomienie lokalne

```sh
npm ci
npm run dev
```

Otwórz `http://localhost:3000/alternative/`.

## Publikacja

Uruchom `npm run build`, a następnie zastąp zawartość katalogu `docs` plikami z `out`, pomijając `api` i `.htaccess`. Zachowaj pusty plik `docs/.nojekyll`, aby GitHub Pages udostępniał katalog `_next`. Publikacja korzysta z gałęzi `main` i katalogu `/docs`.

GitHub Pages udostępnia stronę główną i kreator wyceny. Wysyłka formularza kontaktowego i zapytania o wycenę wymaga serwera z PHP.
