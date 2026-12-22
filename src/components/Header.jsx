import Navbar from './Navbar';
import { formatDate } from '../utils/formatters';
import styles from './Header.module.css';

// Calcolata una sola volta, all'avvio dell'app
const today = formatDate(new Date().toISOString());

export default function Header() {
  return (
    <header className={styles.header}>
      <p className={styles.date}>{today}</p>
      <h1 className={styles.title}>NYT News Reader</h1>
      <Navbar />
    </header>
  );
}
