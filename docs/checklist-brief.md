# Checklist del brief

Stato al 22 dicembre 2026.

| Requisito del brief | Implementazione | Prova | Da completare |
|---|---|---|---|
| Replica della home NYT | Testata, notizia principale, colonna laterale, card, altre notizie, più letti | `src/pages/HomePage.jsx`, `src/components/NewsGrid.jsx`; PDF, pagina 4 | — |
| Notizie dall'API nella home | Top Stories e Most Popular | `src/services/nytApi.js`; prova con dati reali | — |
| UI e UX semplice | Menu unico, ricerca, stati di attesa ed errore | PDF, pagina 5; test di ricerca e navigazione | — |
| Struttura organizzata | Cartelle per responsabilità | README, sezione "Architettura" | — |
| Design responsive | CSS Grid con soglie a 1024 e 768 px | PDF, pagina 6; nessuno scorrimento orizzontale nella home a 800 e 375 px | — |
| Bonus: React Router | Home, sezioni e ricerca | `src/App.jsx` | — |
| Bonus: Axios | Istanza unica con timeout | `src/services/nytApi.js` | — |
| Bonus: React Hooks | `useState`, `useEffect`, `useReducer`, `useRef` e hook personalizzati | `src/context`, `src/hooks`, `src/pages` | — |
| Bonus: Redux o Context API | Context API con `useReducer` | `src/context/NewsContext.jsx` | — |
| Pianificazione e prototipo | Schema **ricostruito a posteriori** | `docs/prototipo-ricostruito.svg` | Nessun disegno originale trovato |
| Presentazione PDF motivata | 12 pagine | `docs/presentazione.pdf` | Rilettura dell'autore |
| Link a GitHub e al sito nel PDF | Pagine 1 e 12 | `docs/presentazione.pdf` | — |
| Codice su GitHub | Repository pubblico | [prj_React](https://github.com/GG-script-code/prj_React) | — |
| Sito online | Netlify, aggiornato a ogni push su `main` | Versione finale provata nel browser il 22 dicembre 2026 | — |
| Scaricare da GitHub e provare | Prova riuscita da una copia pulita | `npm ci`, test, lint, build e avvio | — |
