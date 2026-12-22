import { useEffect, useState } from 'react';
import { getMostPopular } from '../services/nytApi';
import styles from './MostPopular.module.css';

const MAX_ARTICLES = 5;

/**
 * Classifica degli articoli più letti della settimana.
 * È un contenuto secondario: se la richiesta fallisce il blocco non compare,
 * ma il resto della home continua a funzionare.
 */
export default function MostPopular() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let cancelled = false;

    getMostPopular()
      .then(({ data }) => {
        if (!cancelled) setArticles((data.results || []).slice(0, MAX_ARTICLES));
      })
      .catch(() => {
        if (!cancelled) setArticles([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (articles.length === 0) return null;

  return (
    <section className={styles.popular} aria-labelledby="most-popular-title">
      <h2 id="most-popular-title" className={styles.heading}>
        I più letti
      </h2>
      <ol className={styles.list}>
        {articles.map((article) => (
          <li key={article.url} className={styles.item} lang="en">
            <a href={article.url} target="_blank" rel="noopener noreferrer">
              {article.title}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
