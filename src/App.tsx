import { useState } from "react";

const skills = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { group: "Backend & data", items: ["Node.js", "REST APIs", "Supabase", "PostgreSQL"] },
  { group: "Engineering", items: ["Git", "GitHub", "Responsive design", "Testing & debugging", "Application security"] },
];

const projects = [
  {
    number: "01",
    name: "TOYVEX AI Business Assistant",
    type: "SaaS · In development",
    description: "An AI-assisted business operations and customer messaging platform. The project explores multi-tenant architecture, business ownership, role-based access, secure data access, and modern web application development.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
    href: "https://github.com/Toeyoursea19/AI-Business-Assistant",
    linkLabel: "View repository",
    status: "In development",
  },
  {
    number: "02",
    name: "Developer Portfolio",
    type: "Frontend · Personal project",
    description: "A responsive portfolio built to present my development interests, selected work, and technical skills. Designed with a focus on clear content, accessibility, and maintainable components.",
    stack: ["React", "TypeScript", "Vite", "CSS"],
    href: "https://github.com/Toeyoursea19/newPortfolio",
    linkLabel: "View source code",
    status: "Current project",
  },
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Toyosi home">t<span>.</span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#work" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu} className="nav-contact">Let's talk <ArrowIcon /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT OPPORTUNITIES</div>
            <p className="hero-kicker">Hello, I'm Toyosi.</p>
            <h1>I build digital<br /><span>experiences</span> with purpose.</h1>
            <p className="hero-description">Software developer focused on frontend engineering, modern web technologies, and practical AI-powered products.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowIcon /></a>
              <a className="button button-quiet" href="#contact">Get in touch</a>
            </div>
            <div className="hero-meta">
              <span>BASED IN LAGOS, NIGERIA</span>
              <span className="meta-line" />
              <span>OPEN TO REMOTE OPPORTUNITIES</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative abstract code illustration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="art-core">
              <span className="core-bracket">{"<"}</span>
              <span className="core-slash">/</span>
              <span className="core-bracket">{">"}</span>
            </div>
            <div className="float-card float-card-top"><span className="tiny-square" /> thoughtful code</div>
            <div className="float-card float-card-bottom"><span className="tiny-pulse" /> always learning</div>
            <span className="art-index">FIG. 01 — BUILD / ITERATE / IMPROVE</span>
          </div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap intro-inner">
            <p>CURIOUS BY NATURE. <span>DRIVEN BY BUILDING.</span></p>
            <p className="intro-detail">Turning ideas into useful, considered software.</p>
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-label"><span>01</span> / ABOUT</div>
          <div className="about-grid">
            <h2>Engineering is<br />more than code.</h2>
            <div className="about-copy">
              <p className="lead-copy">I enjoy understanding how things work, solving problems, and turning ideas into software people can use.</p>
              <p>My development interests include building responsive interfaces, working with modern JavaScript frameworks, connecting applications to backend services, and learning how to design secure and maintainable systems.</p>
              <p>I'm currently developing <strong>TOYVEX AI Business Assistant</strong>, an ongoing SaaS project that gives me practical experience with application architecture, multi-tenant data access, and product development.</p>
              <p>I value clear thinking, steady improvement, and writing software that solves real problems.</p>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-label"><span>02</span> / TOOLKIT</div>
            <div className="section-heading-row">
              <h2>Technologies I work with.</h2>
              <p>A growing toolkit shaped by hands-on projects and continuous learning.</p>
            </div>
            <div className="skills-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.group}>
                  <h3>{skill.group}</h3>
                  <div className="skill-list">
                    {skill.items.map((item) => <span className="skill-chip" key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
            <p className="skills-note">I keep expanding this toolkit as I build, test, and learn.</p>
          </div>
        </section>

        <section className="content-section section-wrap" id="work">
          <div className="section-label"><span>03</span> / SELECTED WORK</div>
          <div className="section-heading-row work-heading">
            <h2>Projects in progress<br />and under the hood.</h2>
            <p>A look at what I'm building and the engineering ideas I'm exploring.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-topline"><span>{project.type}</span><span className="project-status">{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <a className="text-link" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel} <ArrowIcon /></a>
                </div>
                <div className="project-mark" aria-hidden="true">{project.number === "01" ? "✳" : "⌘"}</div>
              </article>
            ))}
          </div>
          <div className="github-callout">
            <div><span className="callout-label">MORE CODE, MORE LEARNING</span><h3>Explore my GitHub.</h3><p>See repositories, experiments, and the progress behind my projects.</p></div>
            <a className="button button-outline" href="https://github.com/Toeyoursea19" target="_blank" rel="noreferrer">Visit GitHub <ArrowIcon /></a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="section-label"><span>04</span> / CONTACT</div>
            <p className="contact-overline">HAVE A PROJECT OR AN IDEA?</p>
            <h2>Let's build<br /><span>something useful.</span></h2>
            <p className="contact-copy">I'm interested in connecting with developers, teams, founders, and people working on thoughtful technology.</p>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:YOUR_EMAIL@example.com">Email me <ArrowIcon /></a>
              <a className="button button-quiet-light" href="https://www.linkedin.com/in/YOUR-LINKEDIN-URL/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowIcon /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark footer-mark" href="#home">t<span>.</span></a>
        <p>Designed and built with care by Toyosi.</p>
        <div className="footer-links">
          <a href="https://github.com/Toeyoursea19" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
          <a href="https://www.linkedin.com/in/YOUR-LINKEDIN-URL/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} TOYOSI</span>
      </footer>
    </div>
  );
}

export default App;
