import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import NewsGrid from '../components/NewsGrid';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import PageTitle from '../components/PageTitle';
import NotFoundPage from './NotFoundPage';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { SECTIONS } from '../utils/sections';

export default function SectionPage() {
  const { section: sectionId } = useParams();
  const section = SECTIONS.find(({ id }) => id === sectionId);

  // Un indirizzo come /section/abc non corrisponde a nessuna sezione.
  if (!section) return <NotFoundPage />;
  return <SectionNews section={section} />;
}

function SectionNews({ section }) {
  const { state, fetchSection } = useNews();
  const { articles, loading, error } = state;

  useDocumentTitle(section.label);

  useEffect(() => {
    fetchSection(section.id);
  }, [section.id, fetchSection]);

  return (
    <>
      <PageTitle>{section.label}</PageTitle>
      {loading && <Loader />}
      {error && (
        <ErrorState message={error} onRetry={() => fetchSection(section.id)} />
      )}
      {!loading && !error && articles.length === 0 && (
        <EmptyState>Nessun articolo disponibile per questa sezione.</EmptyState>
      )}
      {!loading && !error && <NewsGrid articles={articles} />}
    </>
  );
}
