import { NavLink } from 'react-router-dom';
import { SECTIONS } from '../utils/sections';
import styles from './Navbar.module.css';

const LINKS = [
  { to: '/', label: 'Home' },
  ...SECTIONS.map(({ id, label }) => ({ to: `/section/${id}`, label })),
  { to: '/search', label: 'Cerca' },
];

export default function Navbar() {
  return (
    <nav className={styles.nav} aria-label="Sezioni">
      {LINKS.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
