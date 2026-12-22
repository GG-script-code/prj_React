import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SearchPage from './SearchPage';
import { searchArticles } from '../services/nytApi';

vi.mock('../services/nytApi', () => ({ searchArticles: vi.fn() }));

function search(text) {
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Cerca' }));
}

// Struttura reale di un elemento di `response.docs` (Article Search API)
const searchDoc = {
  web_url: 'https://www.nytimes.com/2026/climate.html',
  headline: { main: 'Climate headline', kicker: '', print_headline: '' },
  abstract: 'Climate abstract',
  byline: { original: 'By Jane Doe' },
  section_name: 'Climate',
  multimedia: {
    default: { url: 'https://static01.nyt.com/a.jpg', height: 400, width: 600 },
    thumbnail: { url: 'https://static01.nyt.com/b.jpg', height: 75, width: 75 },
  },
};

describe('SearchPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("invia la ricerca all'API e gestisce l'assenza di risultati", async () => {
    searchArticles.mockResolvedValue({ data: { response: { docs: [] } } });
    render(<SearchPage />);

    search('  climate ');

    await waitFor(() => expect(searchArticles).toHaveBeenCalledTimes(1));
    expect(searchArticles).toHaveBeenCalledWith('climate');
    expect(await screen.findByText(/Nessun risultato/)).toBeInTheDocument();
  });

  it('mostra titolo, link, autore e immagine dei risultati', async () => {
    searchArticles.mockResolvedValue({ data: { response: { docs: [searchDoc] } } });
    render(<SearchPage />);

    search('climate');

    const link = await screen.findByRole('link', { name: 'Climate headline' });
    expect(link).toHaveAttribute('href', searchDoc.web_url);
    expect(screen.getByText('By Jane Doe')).toBeInTheDocument();
    expect(document.querySelector('img')).toHaveAttribute(
      'src',
      searchDoc.multimedia.default.url
    );
  });

  it('non va in errore se un risultato non ha immagine o autore', async () => {
    const doc = { ...searchDoc, multimedia: {}, byline: null };
    searchArticles.mockResolvedValue({ data: { response: { docs: [doc] } } });
    render(<SearchPage />);

    search('climate');

    expect(await screen.findByText('Climate headline')).toBeInTheDocument();
    expect(document.querySelector('img')).toBeNull();
  });

  it('dopo un errore "Riprova" ripete la stessa ricerca', async () => {
    searchArticles
      .mockRejectedValueOnce(new Error('rete'))
      .mockResolvedValueOnce({ data: { response: { docs: [searchDoc] } } });
    render(<SearchPage />);

    search('climate');
    fireEvent.click(await screen.findByRole('button', { name: 'Riprova' }));

    expect(await screen.findByText('Climate headline')).toBeInTheDocument();
    expect(searchArticles).toHaveBeenLastCalledWith('climate');
  });
});
