import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Contact } from '../components/sections/Contact';
import { Hero } from '../components/sections/Hero';
import { Projects } from '../components/sections/Projects';
import { scrollToSection } from '../lib/utils';

import { Profile } from '../components/sections/Profile';

export function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      scrollToSection(id);
    }
  }, [location.hash]);

  return (
    <main>
      <Hero />
      <Projects />
      <Profile />
      <Contact />
    </main>
  );
}
