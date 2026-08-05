import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-6 border-b border-slate-200 dark:border-slate-800">
        <div className="container flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg">DevPortfolio</Link>
          <nav className="flex items-center gap-4">
            <Link to="/projects" className={"text-sm " + (location.pathname === '/projects' ? 'text-accent' : 'opacity-80')}>Projects</Link>
            <Link to="/about" className={"text-sm " + (location.pathname === '/about' ? 'text-accent' : 'opacity-80')}>About</Link>
            <Link to="/contact" className={"text-sm " + (location.pathname === '/contact' ? 'text-accent' : 'opacity-80')}>Contact</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="flex-1 py-12">
        <div className="container">
          {children}
        </div>
      </main>

      <footer className="py-8 border-t border-slate-100 dark:border-slate-800">
        <div className="container text-center text-sm text-slate-500">© {new Date().getFullYear()} DevPortfolio — Built with React, TypeScript, Tailwind and three.js</div>
      </footer>
    </div>
  );
}
