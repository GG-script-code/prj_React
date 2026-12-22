# Scelte tecniche: domande e risposte

Ogni risposta indica il file in cui verificare.

## Strumenti

**Perché React?** La pagina è fatta di parti ripetute con dati diversi. `ArticleCard` è scritto una volta e mostra notizia principale, card e titoli laterali cambiando la prop `variant`. Quando arrivano i dati, React aggiorna la pagina da solo. → `src/components/ArticleCard.jsx`

**Perché Vite?** È lo strumento usato nel corso. Avvia il progetto in sviluppo, crea i file per la pubblicazione e legge le variabili `VITE_` da `.env`. → `package.json`

**Perché React Router?** Ogni sezione ha un indirizzo da salvare o condividere e i pulsanti avanti e indietro funzionano. `NavLink` evidenzia la voce attiva. → `src/App.jsx`, `src/components/Navbar.jsx`

**Perché Axios e non `fetch`?** Indirizzo di base e tempo massimo di 8 secondi si definiscono una volta sola, e le risposte di errore come 404 o 429 diventano eccezioni. Con `fetch` andrebbero controllate a mano. → `src/services/nytApi.js`

**Perché Context API e non Redux?** I dati condivisi sono quattro: sezione, articoli, caricamento, errore. Redux aggiungerebbe una libreria e altri file senza un vantaggio concreto. Sarebbe utile con molti stati diversi modificati da tante pagine. → `src/context/NewsContext.jsx`

**Perché CSS Modules?** Ogni componente ha il proprio foglio di stile, e classi con lo stesso nome in file diversi non entrano in conflitto.

## Hook

| Hook | Uso nel progetto | File |
|---|---|---|
| `useState` | Testo cercato, risultati, articoli più letti | `SearchPage.jsx`, `MostPopular.jsx` |
| `useEffect` | Chiede gli articoli quando si apre una pagina o cambia sezione | `SectionPage.jsx` |
| `useReducer` | Aggiorna insieme i quattro valori condivisi | `NewsContext.jsx` |
| `useContext` | Legge quei valori dalle pagine | `NewsContext.jsx` |
| `useRef` | Ricorda il numero dell'ultima richiesta senza ridisegnare la pagina | `NewsContext.jsx` |
| `useCallback` | Mantiene stabile `fetchSection`, così `useEffect` non riparte a ogni aggiornamento | `NewsContext.jsx` |

**Perché `useReducer` e non quattro `useState`?** I valori cambiano insieme: all'inizio di una richiesta si attiva il caricamento e si cancella l'errore. Un'unica azione evita combinazioni sbagliate.

## Dati

**Che percorso fa una richiesta?** La pagina chiama `fetchSection`. Il Context segnala il caricamento e chiede i dati a `nytApi`. Alla risposta, il reducer salva gli articoli e React aggiorna la pagina.

**Come sono rappresentati gli stati?** Caricamento: `loading` è vero e compare `Loader`. Errore: `error` contiene un messaggio e compare `ErrorState`. Nessun risultato: l'elenco è vuoto e compare `EmptyState`. Successo: compare `NewsGrid`.

**Cosa succede cambiando sezione in fretta?** Ogni richiesta riceve un numero. Quando arriva una risposta, se il suo numero non è l'ultimo viene ignorata. In alternativa si poteva annullare la richiesta con `AbortController`, ma servivano modifiche in più file.

**Perché convertire i risultati della ricerca?** L'API di ricerca chiama i campi in modo diverso: `headline.main` invece di `title`, `web_url` invece di `url`. `normalizeSearchArticle` li uniforma e `ArticleCard` resta unico. → `src/utils/formatters.js`

**Perché alcuni elementi vengono esclusi?** Top Stories contiene anche promozioni senza titolo o con link `"null"`. `isArticle` tiene solo gli articoli apribili.

**Come funziona la cache?** Una `Map` conserva la richiesta di ogni indirizzo. Tornando su una sezione si riusa la risposta. Se la richiesta fallisce viene rimossa, così "Riprova" ne avvia una nuova. Ricaricando la pagina la cache si svuota.

**Perché due formati di immagine?** La notizia principale usa quello da 2048 px, le card quello da 600 px. In un esempio misurato, 44 KB invece di 229.

## Interfaccia

**Come funziona il responsive?** `NewsGrid` usa CSS Grid con 12 colonne: 8 per la notizia principale, 4 per la colonna laterale e per ogni card. Sotto 1024 px la notizia principale occupa tutta la larghezza; sotto 768 px resta una sola colonna.

**Quali attenzioni all'accessibilità?** Titoli in ordine (h1, h2, h3), contorno visibile navigando da tastiera, errori e caricamento annunciati agli screen reader, lingua dichiarata: italiano per il sito, inglese per gli articoli. Chi preferisce meno movimento non vede animazioni.

## Test e limiti

**Cosa verificano i test?** I comportamenti importanti e i difetti già corretti, simulando le risposte dell'API. Non verificano l'aspetto grafico, controllato nel browser.

**Quali sono i limiti?**

- La chiave API è visibile nel browser. Per nasconderla servirebbe un server.
- La ricerca mostra solo la prima pagina di risultati.
- Per vedere nuove notizie bisogna ricaricare la pagina.
- L'API accetta un numero limitato di richieste: superandolo, l'app chiede di attendere.

**Il prototipo è stato fatto prima?** No. È ricostruito a posteriori dall'applicazione finita.
