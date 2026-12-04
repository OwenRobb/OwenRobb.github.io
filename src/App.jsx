// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

const projects = [
  {
    title: "Husker STEM VR 3.0",
    role: "Development Manager • Unity & C#",
    summary:
      "Virtual reality experience built for UNL Senior Design to showcase STEM pathways and feature an interactive Kiewit Hall environment.",
    bullets: [
      "Coordinated a five-person team in Zenhub, assigned tasks, and communicated progress with project stakeholders.",
      "Implemented gameplay features and optimized 3D assets and Kiewit Hall geometry for smoother VR performance.",
    ],
    tags: ["Unity", "C#", "VR", "3D Optimization", "Zenhub"],
    note: "Source code private (university / sponsor-owned)",
  },
  {
    title: "Ripple Effects",
    role: "Developer • Unity, C# & Accessibility",
    summary:
      "Educational game created with UNL's Biological Systems Engineering team to teach sustainable water management concepts.",
    bullets: [
      "Built gameplay systems, fixed bugs in C#, and supported play-testing sessions to iterate on user feedback.",
      "Added accessibility features including screen reader support and keyboard navigation.",
    ],
    tags: ["Unity", "C#", "Game Dev", "Accessibility"],
    note: "Source code private (university-owned)",
  },
];

const skillGroups = [
  { label: "Languages", items: "C#, C, Java, JavaScript, SQL, HTML" },
  { label: "Frameworks & Web", items: "React, Angular, Node.js" },
  { label: "Tools & Platforms", items: "Unity, Visual Studio, Git/GitHub, MySQL, Linux, Zenhub" },
];

function App() {
  // const [count, setCount] = useState(0)

  return (
<div className="site">
      <header className="hero">
        <p className="location">Omaha, NE • Computer Science, B.S.</p>
        <h1>Owen Robb</h1>
        <p className="bio">
          Software developer focused on C#, Unity/VR, databases, and web
          applications, with team leadership experience across Agile and
          cross-disciplinary projects.
        </p>
        <nav className="links" aria-label="Primary links">
          <a className="btn primary" href="/Owen_Robb_Resume.pdf" download>
            Resume (PDF)
          </a>
          <a
            className="btn"
            href="https://github.com/OwenRobb"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a className="btn" href="mailto:owenrobb333@gmail.com">
            Email
          </a>
        </nav>
      </header>

      <main className="content">
        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="card" key={project.title}>
                <h3>{project.title}</h3>
                <p className="role">{project.role}</p>
                <p className="summary">{project.summary}</p>
                <ul className="bullet-list">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="note">{project.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <div className="skills-list">
            {skillGroups.map((group) => (
              <div className="skill-row" key={group.label}>
                <span className="skill-label">{group.label}</span>
                <span className="skill-items">{group.items}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
