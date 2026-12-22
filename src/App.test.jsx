import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from './App';
import { NewsProvider } from './context/NewsContext';
import { getTopStories, getMostPopular } from './services/nytApi';

vi.mock('./services/nytApi', () => ({
  getTopStories: vi.fn(),
  getMostPopular: vi.fn(),
  searchArticles: vi.fn(),
}));

const response = (title) => ({ data: { results: [{ title, url: title }] } });
const clickSection = (name) =>
  fireEvent.click(screen.getByRole('link', { name }));

function renderApp() {
  render(
    <NewsProvider>
      <App />
    </NewsProvider>
  );
}

describe('Navigazione tra sezioni', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    window.scrollTo = vi.fn(); // non implementato in jsdom
    window.history.pushState({}, '', '/');
    getMostPopular.mockResolvedValue({ data: { results: [] } });
  });

  it('cliccare la sezione già attiva non blocca la pagina in caricamento', async () => {
    getTopStories.mockResolvedValue(response('Notizia home'));
    renderApp();
    await screen.findByText('Notizia home');

    clickSection('home');
    await act(async () => {});

    expect(screen.getByText('Notizia home')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('una risposta lenta non sovrascrive la sezione scelta dopo', async () => {
    let resolveWorld;
    getTopStories.mockImplementation((section) =>
      section === 'world'
        ? new Promise((resolve) => {
            resolveWorld = () => resolve(response('Notizia world'));
          })
        : Promise.resolve(response(`Notizia ${section}`))
    );
    renderApp();
    await screen.findByText('Notizia home');

    clickSection('world');
    clickSection('science');
    await screen.findByText('Notizia science');
    await act(async () => resolveWorld());

    expect(screen.getByText('Notizia science')).toBeInTheDocument();
    expect(screen.queryByText('Notizia world')).not.toBeInTheDocument();
  });
});
