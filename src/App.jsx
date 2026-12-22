import { useEffect, useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

const projects = [
  {
    title: "Husker STEM VR 3.0",
    role: "Development Manager • Unity & C#",
    website: 'https://cse.unl.edu/~jfalkinburg/huskerstemvr/',
    websiteLabel: 'Visit Project Site',
    summary:
      "Virtual reality experience built to showcase STEM pathways. Features an interactive Kiewit Hall environment.",
    bullets: [
      'Managed a 5-person Agile team using Zenhub, tracking sprints and delivering sponsor updates.',
      'Upgraded the C# and Unity codebase to a newer engine version well ahead of a 4-month estimate.',
      'Implemented gameplay mechanics and refined the 3D Kiewit Hall model from architectural assets.',
    ],
    tags: ["Unity", "C#", "VR", "3D Optimization", "Management"],
    // note: "Source code private (university / sponsor-owned)",
    images: [
      { src: '/projects/HuskerSTEMVR1.png', alt: 'Looking up in Kiewit Hall' },
      { src: '/projects/HuskerSTEMVR2.png', alt: 'View of the top floor' },
      { src: '/projects/HuskerSTEMVR3.png', alt: 'An interactive robotic arm' },
    ],
    video: {
      src: '/projects/HuskerSTEMVR4.mp4',
      poster: '/projects/HuskerSTEMVR1.png',
    },
  },
  {
    title: "Ripple Effects",
    role: "Developer • Unity & C#",
    website: 'https://www.rippleeffectsgame.com/',
    websiteLabel: 'Visit Project Site',
    summary:
      "Educational game teaching sustainable water management concepts. Features conservation and resource planning minigames.",
    bullets: [
      'Developed C# and Unity gameplay systems and resolved legacy bugs across the application.',
      'Added screen reader support and keyboard navigation to improve accessibility.',
      'Modernized the existing codebase and collaborated on feature releases within a team workflow.',
    ],
    tags: ["Unity", "C#", "Game Dev", "Accessibility", "UI/UX"],
    // note: "Source code private (university-owned)",
    images: [
      { src: '/projects/RippleEffects1.png', alt: 'Ripple Effects title screen' },
      { src: '/projects/RippleEffects2.png', alt: 'A minigame about watering crops' },
      { src: '/projects/RippleEffects3.png', alt: 'Exploring the town' },
    ],
    video: {
      src: '/projects/RippleEffects4.mp4',
      poster: '/projects/RippleEffects1.png',
    },
  },
];

function App() {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (!activeImage) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveImage(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImage]);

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
          <a
            className="btn"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=owenrobb333@gmail.com&su=Portfolio%20Inquiry"
            target="_blank"
            rel="noreferrer"
          >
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
                {project.website && (
                  <a
                    className="project-link"
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.websiteLabel ?? 'Visit Website'} ↗
                  </a>
                )}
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
                {/* <p className="note">{project.note}</p> */}

                {project.images?.length > 0 && (
                  <div className="project-media-grid">
                    {project.images.map((img) => (
                      <button
                        key={img.src}
                        type="button"
                        className="image-trigger"
                        onClick={() => setActiveImage(img)}
                        aria-label={`View larger: ${img.alt}`}
                      >
                        <img src={img.src} alt={img.alt} />
                      </button>
                    ))}
                  </div>
                )}

                {project.video && (
                  <video
                    className="project-video"
                    controls
                    preload="metadata"
                    poster={project.video.poster}
                  >
                    <source src={project.video.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}         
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
            <a
              className="btn primary"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=owenrobb333@gmail.com&su=Portfolio%20Inquiry"
              target="_blank"
              rel="noreferrer"
            >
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

      {activeImage && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={() => setActiveImage(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActiveImage(null)}
              aria-label="Close screenshot preview"
            >
              ✕
            </button>
            <img src={activeImage.src} alt={activeImage.alt} />
            <p className="lightbox-caption">{activeImage.alt}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App