import { useState, useEffect, useCallback } from 'react';

const DEFAULT_SECTIONS = ['home', 'about', 'skills', 'projects', 'experience', 'services', 'contact'];

export function useActiveSection(
  sectionIds: string[] = DEFAULT_SECTIONS,
  offset: number = 140
) {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || 'home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
      );

      const scrollPosition = scrollTop + offset;
      for (const sectionId of sectionIds) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return { activeSection, scrollProgress, scrollToSection };
}