import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SearchPage from './SearchPage';
import { searchArticles } from '../services/nytApi';

vi.mock('../services/nytApi', () => ({ searchArticles: vi.fn() }));

function search(text) {
  fireEvent.change(screen.getByRole('textbox'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Cerca' }));
}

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
});
