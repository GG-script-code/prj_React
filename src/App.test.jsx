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

const response = (title) => ({
  data: { results: [{ title, url: 'https://www.nytimes.com/a.html' }] },
});
const clickSection = (name) =>
  fireEvent.click(screen.getByRole('link', { name }));

function renderApp() {
  render(
    <NewsProvider>
      <App />
    </NewsProvider>
  );
}

beforeEach(() => {
  vi.resetAllMocks();
  window.scrollTo = vi.fn(); // non implementato in jsdom
  window.history.pushState({}, '', '/');
  getMostPopular.mockResolvedValue({ data: { results: [] } });
});

describe('Home', () => {
  it('mostra gli articoli e la classifica dei più letti', async () => {
    getTopStories.mockResolvedValue(response('Notizia home'));
    getMostPopular.mockResolvedValue(response('Articolo popolare'));
    renderApp();

    expect(await screen.findByText('Notizia home')).toBeInTheDocument();
    expect(await screen.findByText('Articolo popolare')).toBeInTheDocument();
  });

  it('esclude gli elementi promozionali senza titolo o link valido', async () => {
    const { data } = response('Notizia home');
    getTopStories.mockResolvedValue({
      data: {
        results: [
          { title: 'Iscriviti alla newsletter', url: 'null' },
          { title: '', url: '' },
          ...data.results,
        ],
      },
    });
    renderApp();

    expect(await screen.findByText('Notizia home')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(1);
  });

  it('spiega cosa fare quando si supera il limite di richieste', async () => {
    getTopStories.mockRejectedValue({
      response: { status: 429, data: { fault: { faultstring: 'Quota' } } },
    });
    renderApp();

    expect(await screen.findByText(/Attendi un minuto/)).toBeInTheDocument();
    expect(screen.queryByText('Quota')).not.toBeInTheDocument();
  });

  it('funziona anche se i più letti non sono disponibili', async () => {
    getTopStories.mockResolvedValue(response('Notizia home'));
    getMostPopular.mockRejectedValue(new Error('429'));
    renderApp();

    expect(await screen.findByText('Notizia home')).toBeInTheDocument();
    expect(screen.queryByText('I più letti')).not.toBeInTheDocument();
  });
});

describe('Navigazione tra sezioni', () => {
  it('una sezione inesistente mostra "pagina non trovata" senza chiamare l\'API', () => {
    window.history.pushState({}, '', '/section/inesistente');
    renderApp();

    expect(screen.getByText(/Pagina non trovata/)).toBeInTheDocument();
    expect(getTopStories).not.toHaveBeenCalled();
  });

  it('cliccare la sezione già attiva non blocca la pagina in caricamento', async () => {
    getTopStories.mockResolvedValue(response('Notizia home'));
    renderApp();
    await screen.findByText('Notizia home');

    clickSection('Home');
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

    clickSection('World');
    clickSection('Science');
    await screen.findByText('Notizia science');
    await act(async () => resolveWorld());

    expect(screen.getByText('Notizia science')).toBeInTheDocument();
    expect(screen.queryByText('Notizia world')).not.toBeInTheDocument();
  });
});
