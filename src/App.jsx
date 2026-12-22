import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SectionPage from './pages/SectionPage';
import SearchPage from './pages/SearchPage';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/section/:section" element={<SectionPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route
            path="*"
            element={
              <p
                style={{
                  textAlign: 'center',
                  margin: '4rem',
                  color: '#666',
                }}
              >
                Pagina non trovata
              </p>
            }
          />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;