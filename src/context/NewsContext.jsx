import { createContext, useContext, useReducer, useCallback, useRef } from 'react';
import { getTopStories } from '../services/nytApi';
import { isArticle } from '../utils/formatters';

const NewsContext = createContext(null);

const initialState = {
  section: 'home',
  articles: [],
  loading: true,
  error: null,
};

function newsReducer(state, action) {
  switch (action.type) {
    case 'SET_SECTION':
      return { ...state, section: action.payload, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, articles: action.payload, loading: false, error: null };
    case 'FETCH_ERROR':
      return { ...state, articles: [], loading: false, error: action.payload };
    default:
      return state;
  }
}

export function NewsProvider({ children }) {
  const [state, dispatch] = useReducer(newsReducer, initialState);
  // Numero dell'ultima richiesta: le risposte di richieste precedenti si ignorano.
  const latestRequest = useRef(0);

  /**
   * Unico punto che avvia un caricamento: imposta la sezione e recupera gli articoli.
   * Esposta nel Context per consentire retry puliti da qualsiasi componente.
   */
  const fetchSection = useCallback(async (section) => {
    const requestId = ++latestRequest.current;
    dispatch({ type: 'SET_SECTION', payload: section });
    try {
      const { data } = await getTopStories(section);
      if (requestId !== latestRequest.current) return;
      dispatch({ type: 'FETCH_SUCCESS', payload: (data.results || []).filter(isArticle) });
    } catch (err) {
      if (requestId !== latestRequest.current) return;
      const message =
        err.response?.data?.message ||
        err.response?.data?.fault?.faultstring ||
        'Errore nel caricamento delle notizie.';
      dispatch({ type: 'FETCH_ERROR', payload: message });
    }
  }, []);

  return (
    <NewsContext.Provider value={{ state, dispatch, fetchSection }}>
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within <NewsProvider>');
  }
  return context;
}