import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { scrollToSection } from '../lib/utils';

export function useSectionNavigation() {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const navLinks = [
    { id: 'home', label: t('Home', 'Beranda') },
    { id: 'projects', label: t('Projects', 'Proyek') },
    { id: 'about', label: t('Education & Skills', 'Pendidikan & Keahlian') },
    { id: 'experience', label: t('Experience', 'Pengalaman') },
    { id: 'research', label: t('Research', 'Riset') },
    { id: 'achievements', label: t('Awards', 'Prestasi') },
    { id: 'contact', label: t('Contact', 'Kontak') },
  ];

  const goToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      if (!isHome || location.hash) navigate('/');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (!isHome || location.hash !== `#${sectionId}`) {
      navigate(`/#${sectionId}`);
      return;
    }
    scrollToSection(sectionId);
  };

  return { navLinks, goToSection, isHome, pathname: location.pathname };
}
