// src/components/Projects.js
import React from 'react';

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>
      <div className="project-grid">
        {/* Project 1 */}
        <div className="project-card">
          <h3>To-Do App</h3>
          <p>A clean, responsive to-do list built with React and localStorage.</p>
          <div className="project-links">
            <a href="https://github.com/yourname/todo-app" target="_blank" rel="noreferrer">GitHub</a>
            {/* <a href="#" target="_blank" rel="noreferrer">Live Demo</a> */}
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <h3>Weather Dashboard</h3>
          <p>Real-time weather info using a public API and dynamic styling.</p>
          <div className="project-links">
            <a href="https://github.com/yourname/weather-app" target="_blank" rel="noreferrer">GitHub</a>
            {/* <a href="#" target="_blank" rel="noreferrer">Live Demo</a> */}
          </div>
        </div>

        {/* Project 3 — you can replace or remove */}
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>The site you're on! Built with React and a love for beige.</p>
          <div className="project-links">
            <a href="https://github.com/yourname/portfolio" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;