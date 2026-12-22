import { useState } from 'react';
import { searchArticles } from '../services/nytApi';
import NewsGrid from '../components/NewsGrid';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import PageTitle from '../components/PageTitle';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { normalizeSearchArticle } from '../utils/formatters';
import { getErrorMessage } from '../utils/errors';
import styles from './SearchPage.module.css';

export default function SearchPage() {
  useDocumentTitle('Cerca');

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchedTerm, setSearchedTerm] = useState('');

  function handleSubmit(e) {
    e.preventDefault(); // previene il reload della pagina
    const trimmed = query.trim();
    if (trimmed) runSearch(trimmed);
  }

  async function runSearch(term) {
    setLoading(true);
    setError(null);
    setSearchedTerm(term);

    try {
      const { data } = await searchArticles(term);
      setResults((data.response?.docs || []).map(normalizeSearchArticle));
    } catch (err) {
      setError(getErrorMessage(err, 'Ricerca fallita. Riprova.'));
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageTitle>Cerca</PageTitle>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="search"
          aria-label="Cerca articoli"
          className={styles.input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Parola in inglese, es. climate"
        />
        <button
          type="submit"
          className={styles.button}
          disabled={loading || !query.trim()}
        >
          {loading ? 'Cerco…' : 'Cerca'}
        </button>
      </form>

      {loading && <Loader />}

      {!loading && error && (
        <ErrorState message={error} onRetry={() => runSearch(searchedTerm)} />
      )}

      {!loading && !error && searchedTerm && results.length === 0 && (
        <EmptyState>Nessun risultato per “{searchedTerm}”.</EmptyState>
      )}

      {!loading && !error && results.length > 0 && (
        <>
          <p className={styles.resultsTitle}>Risultati per “{searchedTerm}”</p>
          <NewsGrid articles={results} />
        </>
      )}
    </>
  );
}
