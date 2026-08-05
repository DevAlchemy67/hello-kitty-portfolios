import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'dark'|'light'>(() => {
    if (typeof window === 'undefined') return 'light';
    return (localStorage.getItem('theme') as 'dark'|'light') || 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-md bg-slate-100 dark:bg-slate-800"
    >
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  );
}
