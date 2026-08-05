import React from 'react';

export default function About() {
  return (
    <div className="prose dark:prose-invert">
      <h2>About</h2>
      <p>I am a full stack developer and computer science student focused on building minimal, maintainable systems. I enjoy front-end UX, backend APIs, and experimenting with 3D visuals on the web.</p>

      <h3>Skills</h3>
      <ul>
        <li>TypeScript, React, Node.js</li>
        <li>Databases: PostgreSQL, SQLite</li>
        <li>3D & WebGL: three.js, react-three-fiber</li>
        <li>Testing & CI: Vitest, GitHub Actions</li>
      </ul>
    </div>
  );
}
