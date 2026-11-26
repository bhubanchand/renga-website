import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SiteLoader } from './components/SiteLoader';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { ClientsPage } from './pages/ClientsPage';
import { ContactPage } from './pages/ContactPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const location = useLocation();
  const [showLoader, setShowLoader] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem('renga_seen');
    } catch {
      return false;
    }
  });
  const [loaderDone, setLoaderDone] = useState(!showLoader);

  const handleLoaderComplete = useCallback(() => {
    try {
      sessionStorage.setItem('renga_seen', '1');
    } catch {
      // ignore storage errors
    }
    setLoaderDone(true);
    setShowLoader(false);
  }, []);

  return (
    <>
      {showLoader && <SiteLoader onComplete={handleLoaderComplete} />}

      <Navbar hideBrandLogo={showLoader && !loaderDone} />

      <ScrollManager />

      <motion.div
        initial={showLoader ? { opacity: 0 } : false}
        animate={{ opacity: loaderDone ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/capabilities" element={<CapabilitiesPage />} />
                <Route path="/solutions" element={<SolutionsPage />} />
                <Route path="/clients" element={<ClientsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </motion.div>
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
