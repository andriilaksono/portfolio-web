import { Metadata } from './Metadata';
import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { LanguageProvider } from './context/LanguageContext';
import { useTheme } from './hooks/useTheme';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

import { ProjectDetail } from './pages/ProjectDetail';

export default function App({ lang, origin }: { lang: 'en' | 'id'; origin: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <LanguageProvider lang={lang}>
      <Metadata origin={origin} />
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#111827] dark:bg-[#0F172A] dark:text-[#F8FAFC]">
          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
        </div>
    </LanguageProvider>
  );
}
