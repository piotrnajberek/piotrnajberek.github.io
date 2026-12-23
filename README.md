# Piotr Najberek — wizytówka

Strona jest zbudowana w Astro. Edytuj treść w `src/content/profil.md`, wygląd w `src/style.css`, a układ strony w `src/pages/index.astro`.

## Lokalny rozwój

Wymagany jest Node.js 24. W VS Code uruchom:

```sh
npm ci
npm run dev
```

Build statyczny sprawdzisz przez `npm run build`.

## Publikacja i podglądy gałęzi

GitHub Actions buduje każdą gałąź do jednego artefaktu GitHub Pages. `main` trafia do katalogu głównego, a każda inna gałąź do katalogu o takiej samej nazwie, z ukośnikami jako podkatalogami. Przykładowo `test/main` publikuje pod `/test/`, a `test/oferta` pod `/test/oferta/`.

Workflow uruchamia się po pushu, ręcznie lub co 15 minut. W `Settings → Pages` źródłem musi być **GitHub Actions**.
