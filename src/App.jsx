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

function App() {
  return (
    <div className="site">
      <nav className="navbar" aria-label="Section navigation">
        <div className="nav-links">
          <a href="#about">About Me</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="btn primary nav-resume" href="/Resume 2026 - Owen Robb.pdf" download>
          Resume
        </a>
      </nav>

      <header className="hero">
        <p className="location">Omaha, NE • Computer Science, B.S.</p>
        <h1>Owen Robb</h1>
        <div className="links">
          <a className="btn primary" href="/Resume 2026 - Owen Robb.pdf" download>
            Resume
          </a>
          <a
            className="btn"
            href="https://www.linkedin.com/in/owen-robb-7253a832b"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a className="btn" href="mailto:owenrobb333@gmail.com">
            Email
          </a>
        </div>
      </header>

      <main className="content">
        <section id="about" className="about-section" aria-labelledby="about-heading">
          <h2 id="about-heading">About Me</h2>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I&apos;m a software developer focused on C#, databases, Unity, VR,
                and web applications. I have experience leading Agile teams
                and collaborating with people across different fields. I earned my B.S. in
                Computer Science from the University of Nebraska-Lincoln and am
                based in Omaha, NE.
              </p>
              <p>
                Through projects like Husker STEM VR 3.0 and Ripple Effects,
                I&apos;ve gained hands-on experience working in C# and Unity,
                optimizing 3D assets, building gameplay features, and working 
                closely with teammates and sponsors. On Husker STEM VR 3.0, 
                I stepped into the Development Manager role to help run sprints 
                and keep the team on track.
              </p>
              <p>
                Outside of work, I enjoy tinkering with game development
                and exploring new tools and tech. I&apos;m
                looking for a role where I can keep growing as a developer 
                while contributing to meaningful projects.
              </p>
            </div>

            <aside className="about-highlights" aria-label="Quick highlights">
              <h3>Quick Snapshot</h3>
              <ul className="snapshot-list">
                <li>
                  <strong>Location:</strong> Omaha, NE
                </li>
                <li>
                  <strong>Education:</strong> B.S. in Computer Science, UNL
                </li>
                <li>
                  <strong>Minor:</strong> Mathematics
                </li>
                <li>
                  <strong>GPA:</strong> 3.891/4.00
                </li>
                <li>
                  <strong>Focus Areas:</strong> C#, SQL, Unity, VR, Web &amp; Software Dev
                </li>
                <li>
                  <strong>Open To:</strong> Software Engineering, Data Science, &amp; Tech Roles
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-heading">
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

          <div className="other-projects">
            <h3>Additional Coursework</h3>
            <p>
              <strong>Online Store Web App:</strong> Built a class e-commerce application
              covering product listings, shopping cart flow, and database integration.
            </p>
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <div className="skills-list">
            <div className="skill-row">
              <span className="skill-label">Languages</span>
              <div className="skill-pills">
                <span className="skill-pill">C#</span>
                <span className="skill-pill">C</span>
                <span className="skill-pill">Java</span>
                <span className="skill-pill">JavaScript</span>
                <span className="skill-pill">SQL</span>
                <span className="skill-pill">HTML</span>
              </div>
            </div>

            <div className="skill-row">
              <span className="skill-label">Frameworks &amp; Engines</span>
              <div className="skill-pills">
                <span className="skill-pill">React</span>
                <span className="skill-pill">.NET</span>
                <span className="skill-pill">Vite</span>
                <span className="skill-pill">Unity</span>
                <span className="skill-pill">OpenXR</span>
              </div>
            </div>

            <div className="skill-row">
              <span className="skill-label">Tools &amp; Platforms</span>
              <div className="skill-pills">
                <span className="skill-pill">Git</span>
                <span className="skill-pill">Linux</span>
                <span className="skill-pill">VS Code</span>
                <span className="skill-pill">Microsoft Office Suite</span>
              </div>
            </div>

            <div className="skill-row">
              <span className="skill-label">Workflow &amp; Focus</span>
              <div className="skill-pills">
                <span className="skill-pill">Agile / Scrum</span>
                <span className="skill-pill">Database Design</span>
                <span className="skill-pill">VR Development</span>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <p className="bio">
            Feel free to reach out about software engineering, data science, VR development,
            or just to connect.
          </p>
          <div className="links">
            <a className="btn primary" href="mailto:owenrobb333@gmail.com">
              owenrobb333@gmail.com
            </a>
            <a
              className="btn"
              href="https://www.linkedin.com/in/owen-robb-7253a832b"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App