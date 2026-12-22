import { describe, it, expect, vi, afterEach } from 'vitest';
import api, { getTopStories } from './nytApi';

describe('cache delle richieste', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('richiede una sezione una sola volta', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: {} });

    await getTopStories('world');
    await getTopStories('world');

    expect(get).toHaveBeenCalledTimes(1);
  });

  it('dopo un errore permette di riprovare', async () => {
    const get = vi
      .spyOn(api, 'get')
      .mockRejectedValueOnce(new Error('rete'))
      .mockResolvedValueOnce({ data: 'ok' });

    await expect(getTopStories('arts')).rejects.toThrow('rete');
    await expect(getTopStories('arts')).resolves.toEqual({ data: 'ok' });
    expect(get).toHaveBeenCalledTimes(2);
  });
});
