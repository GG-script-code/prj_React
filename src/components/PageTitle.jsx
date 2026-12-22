import styles from './PageTitle.module.css';

export default function PageTitle({ children }) {
  return <h2 className={styles.title}>{children}</h2>;
}
