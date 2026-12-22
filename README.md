# NYT News Reader

Applicazione React che reinterpreta la home page del New York Times con notizie reali: sezioni, articoli più letti, ricerca e layout editoriale responsive.

> **Progetto d'esame** — Full Stack Development e AI, React. Autore: Giuseppe (GG-script-code).

- **Codice:** [github.com/GG-script-code/prj_React](https://github.com/GG-script-code/prj_React)
- **Sito:** [nyt-news-reader-react.netlify.app](https://nyt-news-reader-react.netlify.app/)
- **Presentazione:** [docs/presentazione.pdf](docs/presentazione.pdf)

![Home dell'applicazione su desktop](docs/presentazione/img/home-desktop.jpg)

## Funzionalità

- **Home editoriale:** testata con data, notizia principale, colonna laterale, griglia di articoli, "Altre notizie" e "I più letti"
- **Sezioni:** World, Technology, Science e Arts
- **Ricerca** negli articoli del New York Times
- **Stati dell'API:** caricamento, errore con "Riprova", nessun risultato, successo
- **Design responsive** per telefono, tablet e desktop

## Tecnologie

| Tecnologia | Ruolo |
|---|---|
| **React 19** e Vite | Interfaccia e build |
| **React Router 7** | Pagine `/`, `/section/:section` e `/search` |
| **Axios** | Richieste HTTP |
| **Context API e `useReducer`** | Stato globale delle notizie |
| **CSS Modules** | Stili isolati per componente |
| **Vitest e Testing Library** | Test automatici |

## Scelte tecniche

- **Context API invece di Redux:** lo stato globale è piccolo (sezione, articoli, caricamento, errore). Tre azioni bastano a descriverlo: `SET_SECTION`, `FETCH_SUCCESS` e `FETCH_ERROR`.
- **Risposte in ritardo ignorate:** ogni richiesta ha un numero. Se l'utente cambia sezione, le risposte delle richieste precedenti vengono scartate.
- **Cache in memoria:** sezioni e articoli più letti vengono richiesti una sola volta, fino al ricaricamento della pagina. Riduce le chiamate all'API, che ha un limite di richieste.
- **Un solo formato per gli articoli:** i risultati della ricerca hanno una struttura diversa e vengono convertiti in quella di Top Stories, così `ArticleCard` serve entrambi.
- **Immagini proporzionate:** le card scaricano il formato da 600 px, solo la notizia principale quello da 2048 px.
- **"I più letti" è secondario:** se la richiesta fallisce, il blocco non compare e la home continua a funzionare.
- **Immagini con `alt=""`:** accompagnano il titolo, che contiene già l'informazione.

## Avvio in locale

Serve Node.js con npm: versione 22.22.2 o successiva della serie 22, 24.15 o successiva della serie 24, oppure 26.

```bash
git clone https://github.com/GG-script-code/prj_React.git
cd prj_React
npm install
cp .env.example .env
```

### Configurazione

In `.env`, sostituisci il valore di esempio con la tua chiave, ottenuta da [developer.nytimes.com](https://developer.nytimes.com/get-started):

```text
VITE_NYT_API_KEY=la_tua_chiave
```

Per la chiave servono le API Top Stories, Most Popular e Article Search. `.env` è escluso da Git: non va mai pubblicato.

### Comandi

```bash
npm run dev      # http://localhost:5173
npm run lint     # controllo del codice
npm run build    # build di produzione
npm run preview  # anteprima della build
```

## Test

```bash
npm run test
```

I test verificano ricerca, navigazione, home, stato globale, card e cache. Le risposte dell'API sono simulate, quindi non servono né la rete né la chiave. Si trovano accanto ai file che verificano.

## Architettura

La pagina chiede una sezione a `NewsContext`, che avvia la richiesta tramite `nytApi` e aggiorna lo stato; i componenti mostrano il risultato. Ricerca e "I più letti" tengono i dati nel proprio componente, perché nessun altro li usa.

```text
src/
├── components/    # Header, Navbar, NewsGrid, ArticleCard, MostPopular, Loader, ErrorState, Footer e altri
├── pages/         # HomePage, SectionPage, SearchPage, NotFoundPage
├── context/       # NewsContext: stato globale e caricamento delle sezioni
├── services/      # nytApi: istanza Axios, endpoint e cache
├── hooks/         # useDocumentTitle
└── utils/         # formatters: date, testi, immagini, conversione degli articoli; errors: messaggi; sections: elenco delle sezioni
```

`docs/` contiene la presentazione, le [domande e risposte sulle scelte tecniche](docs/domande-tecniche.md), la checklist del brief e un prototipo ricostruito a posteriori.

## Pubblicazione

Il sito è su Netlify. `netlify.toml` definisce comando di build, cartella e versione di Node; `public/_redirects` permette di aprire direttamente indirizzi come `/section/world`. La variabile `VITE_NYT_API_KEY` va impostata nel pannello di Netlify.

## API utilizzate

- **Top Stories:** `/topstories/v2/{section}.json`
- **Most Popular:** `/mostpopular/v2/viewed/7.json`
- **Article Search:** `/search/v2/articlesearch.json`

## Limiti noti

- La chiave API è visibile nel browser, perché l'app non ha un server. Per un prodotto reale servirebbe un backend che la protegga.
- La ricerca mostra solo la prima pagina di risultati.
- Per vedere nuove notizie in una sezione già aperta bisogna ricaricare la pagina.

## Licenza

Progetto didattico, non affiliato a The New York Times. I contenuti editoriali sono © The New York Times Company.
