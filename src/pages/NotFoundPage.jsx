import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Pagina non trovata');

  return (
    <EmptyState>
      Pagina non trovata. <Link to="/">Torna alla home</Link>
    </EmptyState>
  );
}
