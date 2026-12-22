import { useEffect } from 'react';
import { useNews } from '../context/NewsContext';
import NewsGrid, { GRID_SIZE } from '../components/NewsGrid';
import ArticleCard from '../components/ArticleCard';
import MostPopular from '../components/MostPopular';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';
import useDocumentTitle from '../hooks/useDocumentTitle';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { state, fetchSection } = useNews();
  const { articles, loading, error } = state;

  useDocumentTitle('Home');

  useEffect(() => {
    fetchSection('home');
  }, [fetchSection]);

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={() => fetchSection('home')} />;
  if (articles.length === 0) {
    return (
      <p style={{ textAlign: 'center', margin: '4rem 0', color: '#666' }}>
        Nessun articolo disponibile.
      </p>
    );
  }

  const moreArticles = articles.slice(GRID_SIZE, GRID_SIZE + 6);

  return (
    <>
      <NewsGrid articles={articles} />

      <div className={styles.more}>
        {moreArticles.length > 0 && (
          <section aria-labelledby="more-news-title">
            <h2 id="more-news-title" className={styles.heading}>
              Altre notizie
            </h2>
            <div className={styles.list}>
              {moreArticles.map((article) => (
                <ArticleCard key={article.url} article={article} variant="compact" />
              ))}
            </div>
          </section>
        )}
        <MostPopular />
      </div>
    </>
  );
}