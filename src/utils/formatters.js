/**
 * Formatta una data ISO in formato editoriale italiano.
 * Esempio: "2026-11-10T08:30:00Z" → "martedì 10 novembre 2026"
 */
export function formatDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Tronca un testo a `maxLength` caratteri, aggiungendo ellissi.
 * Utile per gli abstract delle card.
 */
export function truncate(text, maxLength = 160) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
}

/**
 * Restituisce l'URL dell'immagine più adatta, oppure null se non ce ne sono.
 * La notizia principale usa il formato grande (2048 px); le card quello da
 * 600 px, molto più leggero. Se il formato manca, si usa la prima immagine.
 */
export function getBestImage(multimedia, isLarge = false) {
  if (!Array.isArray(multimedia) || multimedia.length === 0) return null;

  const format = isLarge ? 'Super Jumbo' : 'threeByTwoSmallAt2X';
  const image = multimedia.find((m) => m.format === format) || multimedia[0];

  // Un URL relativo va completato con il dominio del NYT.
  return image.url.startsWith('http')
    ? image.url
    : `https://www.nytimes.com/${image.url}`;
}

/**
 * Top Stories include anche elementi promozionali senza titolo o con url
 * vuoto o "null": non sono articoli apribili, quindi vanno esclusi.
 */
export function isArticle({ title, url }) {
  return Boolean(title) && Boolean(url?.startsWith('http'));
}

/**
 * Converte un risultato di Article Search nel formato di Top Stories,
 * così ArticleCard può mostrare entrambi senza conoscere la differenza.
 */
export function normalizeSearchArticle(doc) {
  const image = doc.multimedia?.default;
  return {
    title: doc.headline?.main,
    url: doc.web_url,
    abstract: doc.abstract,
    byline: doc.byline?.original,
    section: doc.section_name,
    multimedia: image?.url ? [image] : [],
  };
}
