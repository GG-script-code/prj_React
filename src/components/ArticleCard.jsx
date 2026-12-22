import styles from './ArticleCard.module.css';
import { getBestImage, truncate } from '../utils/formatters';
import { getSectionName } from '../utils/sections';

/**
 * Card riutilizzabile per un articolo NYT.
 *
 * @param {object} article  - oggetto articolo dell'API NYT
 * @param {string} variant  - 'hero' | 'default' | 'compact'
 */
export default function ArticleCard({ article, variant = 'default' }) {
  const isHero = variant === 'hero';
  // La variante compact mostra solo il testo
  const imageUrl =
    variant === 'compact' ? null : getBestImage(article.multimedia, isHero);

  return (
    <article className={`${styles.card} ${styles[variant]}`} lang="en">
      {imageUrl && (
        <div className={styles.imageWrapper}>
          <img
            src={imageUrl}
            alt=""
            className={styles.image}
            loading={isHero ? 'eager' : 'lazy'}
          />
        </div>
      )}

      <div className={styles.content}>
        {article.section && (
          <span className={styles.section}>{getSectionName(article.section)}</span>
        )}

        <h3 className={styles.title}>
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h3>

        {article.abstract && variant !== 'compact' && (
          <p className={styles.abstract}>{truncate(article.abstract, 180)}</p>
        )}

        {article.byline && (
          <span className={styles.byline}>{article.byline}</span>
        )}
      </div>
    </article>
  );
}