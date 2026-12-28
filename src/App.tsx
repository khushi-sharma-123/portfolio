import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X, Sparkles } from 'lucide-react'

const navigation = ['About', 'Skills', 'Projects', 'Experience', 'Contact']

const projects = [
  {
    number: '01',
    title: 'Music Streaming Platform',
    category: 'FULL-STACK APPLICATION',
    status: 'Completed',
    summary: 'A full-stack music streaming experience with authentication, role-based access, media uploads and playback.',
    details: 'Built a responsive React interface backed by Node.js, Express and MongoDB. The platform supports authenticated users, role-based access control, album creation, song uploads and playback. ImageKit is used for cloud media storage, and REST APIs were tested with Postman.',
    features: ['JWT authentication and role-based access control', 'Album creation and song upload workflows', 'Song playback and cloud media storage with ImageKit', 'REST API integration and responsive UI'],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'ImageKit']
  },
  {
    number: '02',
    title: 'Job Track Management System',
    category: 'INTERNSHIP PROJECT',
    status: 'Built during internship',
    summary: 'A full-stack application to organize and track job applications in one place.',
    details: 'Developed during the Full Stack Developer internship at Helpful Insight. The system is designed to help users keep track of company names, roles, application sources and application statuses.',
    features: ['Track company and job role details', 'Record where an application was found', 'Organize applications by their current status', 'Frontend and backend development'],
    stack: ['Full-stack development', 'React.js', 'Node.js', 'Database']
  },
  {
    number: '03',
    title: 'AI Agent Deployment Hub',
    category: 'AI / DEVELOPER TOOLING',
    status: 'In progress',
    summary: 'A guided deployment experience intended to make deploying AI agents more approachable for beginners.',
    details: 'An ongoing project focused on guiding beginners through AI agent deployment and helping them troubleshoot deployment errors. The workflow and implementation are still being developed.',
    features: ['Guided AI agent deployment workflow', 'Beginner-friendly deployment guidance', 'Troubleshooting support for deployment errors'],
    stack: ['AI Agents', 'LLM APIs', 'Developer Tooling', 'Deployment']
  },
  {
    number: '04',
    title: 'Krikbuzz Live',
    category: 'REAL-TIME WEB APPLICATION',
    status: 'Under development',
    summary: 'A cricket match experience built around live scoring and real-time updates.',
    details: 'A real-time cricket application using a TypeScript and Fastify backend, PostgreSQL, Redis, JWT and WebSockets. The live broadcast scoring flow currently has a known limitation: it works only while the admin is logged in, so that flow still needs to be fixed and verified.',
    features: ['Real-time match updates using WebSockets', 'Backend built with Fastify and TypeScript', 'PostgreSQL data storage and Redis support', 'Admin-managed scoring workflow'],
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Redis', 'JWT', 'WebSockets']
  }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null)

  return (
    <main>
      <div className="space-backdrop" aria-hidden="true">
        <div className="nebula nebula-one" />
        <div className="nebula nebula-two" />
        <div className="stars" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Khushi Sharma home">
          <span className="brand-mark">K<span>.</span></span>
          <span className="brand-name">KHUSHI SHARMA</span>
        </a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, WORLD. I'M</p>
          <h1>Khushi<br /><span>Sharma.</span></h1>
          <div className="hero-role"><span /> FULL-STACK DEVELOPER <i>✳</i> CREATIVE BUILDER</div>
          <p className="hero-description">
            I turn ideas into thoughtful digital experiences — blending clean engineering,
            curious experimentation, and a little imagination.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="text-button" href="#about">Get to know me <ArrowDown size={16} /></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/khushi-sharma-123" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <span className="social-line" />
            <span>JAIPUR, INDIA · BUILDING FOR EVERYWHERE</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Khushi Sharma portrait in a cosmic setting">\n          <img className="hero-portrait" src="/khushi-portrait.jpg" alt="Khushi Sharma, full-stack developer" />
          <div className="art-label label-top"><Sparkles size={14} /> EXPLORING THE DIGITAL UNIVERSE</div>
          <div className="mission-card">
            <span className="card-eyebrow">CURRENT MISSION <span className="live-pulse" /></span>
            <strong>Building beyond<br />the ordinary.</strong>
            <span className="mission-caption">FULL-STACK DEVELOPMENT · AI</span>
          </div>
          <div className="coordinate-mark"><span>26° 54' N</span><i /><span>75° 47' E</span></div>
          <div className="signal-bars"><span /><span /><span /><span /><span /></div>
          <div className="planet-glow" />
          <div className="planet-ring ring-back" />
          <div className="planet">
            <div className="planet-crater crater-one" />
            <div className="planet-crater crater-two" />
            <div className="planet-crater crater-three" />
          </div>
          <div className="astronaut">
            <div className="helmet"><div className="visor"><span /></div></div>
            <div className="neck" />
            <div className="suit"><div className="suit-panel" /><div className="suit-badge">K</div></div>
            <div className="arm arm-left" /><div className="arm arm-right" />
            <div className="leg leg-left" /><div className="leg leg-right" />
            <div className="jetpack" />
          </div>
          <div className="planet-ring ring-front" />
          <div className="float-chip chip-one"><span className="chip-dot purple" /> React.js</div>
          <div className="float-chip chip-two"><span className="chip-dot cyan" /> Node.js</div>
          <div className="float-chip chip-three"><span className="chip-dot pink" /> Curiosity.exe</div>
          <div className="orbit-console">
            <div className="console-head"><span>FLIGHT LOG</span><span>NO. 001</span></div>
            <div className="console-main"><b>04</b><span>PROJECTS<br />IN THE UNIVERSE</span></div>
            <div className="console-track"><i /></div>
            <div className="console-foot"><span>IDEA → BUILD → LAUNCH</span><Sparkles size={13} /></div>
          </div>
          <div className="art-label label-bottom">FIG. 01 — THE BUILDER'S ORBIT</div>
        </div>
        <a href="#about" className="scroll-cue"><span /> SCROLL TO EXPLORE</a>
        <div className="hero-index">01 <span>/</span> 06</div>
      </section>

      <section className="content-section section-shell" id="about">
        <p className="section-overline">01 / A LITTLE ABOUT ME</p>
        <h2>Curious mind.<br /><span>Builder's hands.</span></h2>
        <p className="section-lead">I'm a Computer Science undergraduate and full-stack developer who enjoys building useful things for the web. I care about the details — from a thoughtful interface to the systems working behind it.</p>
      </section>

      <section className="content-section section-shell" id="skills">
        <p className="section-overline">02 / MY TOOLKIT</p>
        <h2>Tools for turning<br /><span>ideas into reality.</span></h2>
        <div className="simple-grid">
          {['React.js', 'JavaScript', 'TypeScript', 'HTML & CSS', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Tailwind CSS', 'Git & GitHub', 'JWT & RBAC', 'Python'].map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}
        </div>
      </section>

      <section className="content-section section-shell" id="projects">
        <p className="section-overline">03 / SELECTED MISSIONS</p>
        <h2>Things I've<br /><span>put into orbit.</span></h2>
        <div className="project-list">
          <article className="project-row"><span className="project-number">01</span><div><h3>Music Streaming Platform</h3><p>Full-stack music experience · React, Node.js, Express, MongoDB</p></div><span className="project-state">FULL-STACK</span></article>
          <article className="project-row"><span className="project-number">02</span><div><h3>Job Track Management System</h3><p>Application tracking platform · Built during Helpful Insight internship</p></div><span className="project-state">FULL-STACK</span></article>
          <article className="project-row"><span className="project-number">03</span><div><h3>AI Agent Deployment Hub</h3><p>A guided deployment experience for developers exploring AI agents</p></div><span className="project-state in-progress">IN PROGRESS</span></article>
          <article className="project-row"><span className="project-number">04</span><div><h3>Krikbuzz Live</h3><p>Real-time cricket scoring and match experience</p></div><span className="project-state">EXPLORATION</span></article>
        </div>
      </section>

      <section className="content-section section-shell" id="experience">
        <p className="section-overline">04 / THE JOURNEY SO FAR</p>
        <h2>Learning by<br /><span>building in public.</span></h2>
        <div className="timeline">
          <article><span className="timeline-date">2025 · 2 MONTHS</span><h3>Full Stack Developer Intern</h3><p>Helpful Insight · Jaipur</p><p>Worked across frontend and backend development on a job application tracking system.</p></article>
          <article><span className="timeline-date">2025 · 1 MONTH</span><h3>Frontend Developer Intern</h3><p>CodeSoft · Remote</p><p>Built responsive interfaces using HTML, CSS, and JavaScript.</p></article>
          <article><span className="timeline-date">2024 — 2028</span><h3>B.Tech, Computer Science & Engineering</h3><p>Jaipur Engineering College and Research Centre</p></article>
        </div>
      </section>

      <section className="content-section section-shell" id="contact">
        <p className="section-overline">05 / YOUR NEXT COLLABORATION</p>
        <h2>Have a good idea?<br /><span>Let's build it.</span></h2>
        <p className="section-lead">I'm open to connecting with teams, builders, and people who are creating something meaningful.</p>
        <a className="primary-button" href="mailto:khushisharna.1705@gmail.com">Say hello <ArrowUpRight size={17} /></a>
      </section>
      {selectedProject && (
        <div className="project-modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={20} /></button>
            <p className="section-overline">{selectedProject.number} / {selectedProject.category}</p>
            <div className="modal-title-row"><h2 id="project-modal-title">{selectedProject.title}</h2><span className="modal-status">{selectedProject.status}</span></div>
            <p className="modal-summary">{selectedProject.summary}</p>
            <h3>Overview</h3>
            <p className="modal-body">{selectedProject.details}</p>
            <h3>Key features</h3>
            <ul className="modal-features">{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <h3>Technology</h3>
            <div className="modal-stack">{selectedProject.stack.map((item) => <span className="skill-pill" key={item}>{item}</span>)}</div>
            <div className="modal-link-note">Live demo and source-code links will be added here once the project URLs are ready.</div>
          </section>
        </div>
      )}
      <footer className="site-footer section-shell"><span>© 2026 KHUSHI SHARMA</span><span>MADE WITH CURIOSITY <i>✳</i></span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  )
}

export default App