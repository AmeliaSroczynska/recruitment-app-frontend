# Aplikacja webowa do zarządzania procesami rekrutacyjnymi i wdrożeniowymi w organizacjach studenckich - frontend

Backend jest w osobnym repozytorium: [recruitment-app-backend](https://github.com/AmeliaSroczynska/recruitment-app-backend).

## Gdzie działa

Aplikacja jest dostępna pod adresem https://rekrutownik.vercel.app. Zapytania do `/api/` Vercel przekazuje do backendu https://rekrutownik-backend.vercel.app (plik `vercel.json`).

## Technologie

React 19, TypeScript, Vite, Tailwind CSS v4, komponenty shadcn/ui, ikony lucide-react, React Router, Recharts (wykresy), dnd-kit (przeciąganie).

## Co jest w projekcie

- `src/page/` - ekrany aplikacji (logowanie, panel organizacji, panel kandydata, publiczny formularz, strona główna)
- `src/components/` - komponenty pogrupowane według funkcji (np. `applications`, `forms`, `interviews`, `onboarding`, `settings`), a w `ui/` komponenty shadcn
- `src/auth/` - stan zalogowanego użytkownika i ochrona stron wymagających logowania
- `src/lib/api.ts` - funkcja do komunikacji z API backendu
- `src/panel/` - typy i uprawnienia ról w panelu organizacji
- `src/index.css` - kolory, fonty i motyw Tailwinda
- `.github/workflows/` - CI (Prettier, ESLint, build)

## Jak uruchomić lokalnie

Potrzebny jest Node.js 22 (minimum 20.19) i uruchomiony lokalnie backend (http://localhost:8000).

```bash
npm install
npm run dev
```

Aplikacja działa pod http://localhost:5173. Vite przekazuje zapytania `/api` do backendu na porcie 8000 (`vite.config.ts`), więc nie trzeba ustawiać CORS.

## Sprawdzanie kodu

```bash
npm run format:check
npm run lint
npm run build
```
