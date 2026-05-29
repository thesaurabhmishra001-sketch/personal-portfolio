import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { CodingProfiles } from './components/CodingProfiles';
import { Experience } from './components/Experience';
import { ResumeEducation } from './components/ResumeEducation';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useActiveSection } from './hooks/useActiveSection';
import { useLenis } from './hooks/useLenis';
import { ScrollProgress } from './components/ScrollProgress';
import { CaseStudyPage } from './pages/CaseStudyPage';

const sectionIds = ['home', 'about', 'skills', 'projects', 'coding', 'experience', 'contact'];

type ToastType = 'success' | 'error';

const PageWrapper = ({ onToast }: { onToast: (_message: string, _type: ToastType) => void }) => (
  <>
    <Hero />
    <About />
    <Skills />
    <Projects />
    <CodingProfiles />
    <Experience />
    <ResumeEducation />
    <Contact onToast={onToast} />
  </>
);

const AppContent = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const activeSection = useActiveSection(sectionIds);
  const location = useLocation();

  useLenis();

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toastStyle = useMemo(
    () =>
      toast?.type === 'success'
        ? 'from-emerald-500 to-sky-400 border-emerald-400'
        : 'from-rose-500 to-fuchsia-500 border-rose-400',
    [toast]
  );

  const handleToast = (message: string, type: ToastType) => {
    setToast({ message, type });
  };

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)] transition-colors duration-500">
      <ScrollProgress />
      <div id="top" className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),_transparent_25%)]" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_center,_rgba(15,23,42,0.6),_rgba(2,6,23,0.92)_95%)]" />
      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper onToast={handleToast} />} />
          <Route path="/case-study/:projectId" element={<CaseStudyPage />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed bottom-6 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 rounded-3xl border border-white/10 bg-gradient-to-r ${toastStyle} p-4 shadow-glow`}
          >
            <p className="text-sm font-semibold text-white">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;
