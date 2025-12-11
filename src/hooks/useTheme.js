import { useEffect } from 'react';

export const useTheme = () => {
  useEffect(() => {
    // Always use dark mode
    const root = window.document.documentElement;
    root.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }, []);

  return { theme: 'dark' };
};

