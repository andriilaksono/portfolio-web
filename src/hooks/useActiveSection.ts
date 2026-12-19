import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState('');
  const ids = sectionIds.join(',');

  useEffect(() => {
    if (!ids) return;
    const sections = ids.split(',').map(id => document.getElementById(id));
    const update = () => {
      const marker = Math.max(96, window.innerHeight * 0.25);
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let current = '';
      for (const section of sections) {
        if (section && (bottom || section.getBoundingClientRect().top <= marker)) {
          current = section.id;
        }
      }
      setActiveId(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids]);

  return activeId;
}
