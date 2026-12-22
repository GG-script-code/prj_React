import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Dati forniti da{' '}
        <a
          href="https://developer.nytimes.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          The New York Times API
        </a>
      </p>
      <p>Progetto didattico, non affiliato a The New York Times.</p>
    </footer>
  );
}
