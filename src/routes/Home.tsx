import React from 'react';
import Hero3D from '../components/Hero3D';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="grid gap-8 md:grid-cols-2 items-center">
      <div>
        <h1 className="text-3xl md:text-4xl font-semibold">Hello — I'm a Full Stack Developer & Computer Science Student</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">I build minimal, reliable web applications and explore 3D interaction. I enjoy learning new systems, building end-to-end features, and sharing knowledge.</p>

        <div className="mt-6 flex gap-3">
          <Link to="/projects" className="inline-block px-4 py-2 rounded-md bg-accent text-white text-sm">View projects</Link>
          <Link to="/about" className="inline-block px-4 py-2 rounded-md border border-slate-200 dark:border-slate-800 text-sm">About me</Link>
        </div>

        <ul className="mt-8 text-sm text-slate-500">
          <li>Location: Remote</li>
          <li>Open to internships & contributions</li>
        </ul>
      </div>

      <div>
        <Hero3D />
      </div>
    </section>
  );
}
