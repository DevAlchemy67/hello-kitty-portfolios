import React from 'react';

const projects = [
  {
    title: 'Taskify',
    desc: 'A minimal task manager with realtime sync.',
    tech: 'React, TypeScript, Supabase',
    link: '#'
  },
  {
    title: 'Portfolio Builder',
    desc: 'Static site generator for developer portfolios.',
    tech: 'Next.js, Tailwind',
    link: '#'
  },
  {
    title: '3D Playground',
    desc: 'Small experiments with three.js and webGL.',
    tech: 'three.js, react-three-fiber',
    link: '#'
  }
];

export default function Projects() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Projects</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300">A few examples of work and experiments.</p>

      <div className="mt-6 grid gap-4">
        {projects.map((p) => (
          <article key={p.title} className="p-4 border rounded-md border-slate-100 dark:border-slate-800">
            <h3 className="font-medium">{p.title}</h3>
            <p className="text-sm text-slate-500">{p.desc}</p>
            <div className="mt-2 text-xs text-slate-400">{p.tech}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
