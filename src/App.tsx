import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, MeshTransmissionMaterial, Sparkles } from '@react-three/drei'
import type { Group, Mesh } from 'three'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X, Download, ExternalLink } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Music Streaming Platform',
    category: 'MEDIA EXPERIENCE',
    status: 'Completed',
    summary: 'A full-stack music platform for discovering, uploading and playing music.',
    details: 'Built a responsive React interface backed by Node.js, Express and MongoDB. The platform supports authenticated users, role-based access control, album creation, song uploads and playback. ImageKit is used for cloud media storage, and REST APIs were tested with Postman.',
    features: ['JWT authentication and role-based access control', 'Album creation and song upload workflows', 'Song playback and cloud media storage with ImageKit', 'REST API integration and responsive UI'],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'ImageKit'],
    visual: 'wave'
  },
  {
    number: '02',
    title: 'Job Track Management System',
    category: 'PRODUCTIVITY SYSTEM',
    status: 'Built during internship',
    summary: 'A focused workspace for organizing job applications and their progress.',
    details: 'Developed during the Full Stack Developer internship at Helpful Insight. The system is designed to help users keep track of company names, roles, application sources and application statuses.',
    features: ['Track company and job role details', 'Record where an application was found', 'Organize applications by their current status', 'Frontend and backend development'],
    stack: ['Full-stack development', 'React.js', 'Node.js', 'Database'],
    visual: 'grid'
  },
  {
    number: '03',
    title: 'AI Agent Deployment Hub',
    category: 'AI / DEVELOPER TOOLING',
    status: 'In progress',
    summary: 'A guided deployment experience designed to make AI agents more approachable.',
    details: 'An ongoing project focused on guiding beginners through AI agent deployment and helping them troubleshoot deployment errors. The workflow and implementation are still being developed.',
    features: ['Guided AI agent deployment workflow', 'Beginner-friendly deployment guidance', 'Troubleshooting support for deployment errors'],
    stack: ['AI Agents', 'LLM APIs', 'Developer Tooling', 'Deployment'],
    visual: 'nodes'
  },
  {
    number: '04',
    title: 'Krikbuzz Live',
    category: 'REAL-TIME APPLICATION',
    status: 'Under development',
    summary: 'A cricket match experience built around live scoring and real-time updates.',
    details: 'A real-time cricket application using a TypeScript and Fastify backend, PostgreSQL, Redis, JWT and WebSockets. The live broadcast scoring flow currently has a known limitation: it works only while the admin is logged in, so that flow still needs to be fixed and verified.',
    features: ['Real-time match updates using WebSockets', 'Backend built with Fastify and TypeScript', 'PostgreSQL data storage and Redis support', 'Admin-managed scoring workflow'],
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Redis', 'JWT', 'WebSockets'],
    visual: 'score'
  }
]

const skills = [
  { group: 'FRONTEND', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Responsive Design'] },
  { group: 'BACKEND', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Cookies', 'RBAC'] },
  { group: 'DATA & TOOLS', items: ['MongoDB', 'Mongoose', 'Git', 'GitHub', 'Postman', 'ImageKit'] },
  { group: 'AI EXPLORATION', items: ['RAG', 'Vector Databases', 'LLM APIs', 'LangGraph', 'CrewAI', 'Google Cloud'] }
]

function Sculpture() {
  const root = useRef<Group>(null)
  const ring = useRef<Mesh>(null)
  const core = useRef<Mesh>(null)
  useFrame((state, delta) => {
    if (!root.current) return
    root.current.rotation.y += delta * 0.12
    root.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.08 + state.pointer.y * 0.08
    root.current.rotation.z = state.pointer.x * 0.08
    if (ring.current) ring.current.rotation.z += delta * 0.18
    if (core.current) core.current.rotation.y -= delta * 0.25
  })
  return (
    <group ref={root}>
      <Float speed={1.1} rotationIntensity={0.16} floatIntensity={0.22}>
        <mesh ref={core} castShadow>
          <icosahedronGeometry args={[1.08, 1]} />
          <meshStandardMaterial color="#e7e2d7" metalness={0.82} roughness={0.22} flatShading />
        </mesh>
        <mesh scale={1.17} rotation={[0.3, 0.2, 0]}>
          <icosahedronGeometry args={[1.08, 1]} />
          <meshBasicMaterial color="#f27b38" wireframe transparent opacity={0.34} />
        </mesh>
        <mesh ref={ring} rotation={[1.05, 0.25, -0.4]}>
          <torusGeometry args={[1.72, 0.035, 16, 160]} />
          <meshStandardMaterial color="#f28a45" metalness={0.7} roughness={0.25} emissive="#6b2d12" emissiveIntensity={0.45} />
        </mesh>
        <mesh rotation={[0.2, 0.7, 0.9]}>
          <torusGeometry args={[2.05, 0.012, 8, 160]} />
          <meshBasicMaterial color="#9cc9dc" transparent opacity={0.65} />
        </mesh>
        <mesh position={[1.8, 0.55, 0.15]} castShadow>
          <octahedronGeometry args={[0.27, 0]} />
          <meshStandardMaterial color="#f28a45" metalness={0.65} roughness={0.2} />
        </mesh>
        <mesh position={[-1.55, -0.85, 0.2]} castShadow>
          <dodecahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#9cc9dc" metalness={0.7} roughness={0.24} />
        </mesh>
      </Float>
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#fff0dc" />
      <pointLight position={[-4, -2, 2]} intensity={22} color="#ef7135" distance={8} />
      <pointLight position={[3, 2, -3]} intensity={15} color="#8bc8df" distance={8} />
      <Suspense fallback={null}>
        <Environment preset="city" />
        <Sculpture />
      </Suspense>
      <Sparkles count={75} scale={7} size={1.7} speed={0.22} color="#d8c9b5" opacity={0.6} />
    </>
  )
}

function ProjectArtwork({ type }: { type: string }) {
  if (type === 'wave') return <div className="art-wave" aria-hidden="true">{Array.from({ length: 25 }, (_, i) => <i key={i} style={{ height: `${18 + Math.abs(Math.sin(i * 0.7)) * (30 + (i % 4) * 9)}%` }} />)}</div>
  if (type === 'grid') return <div className="art-grid" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
  if (type === 'nodes') return <div className="art-nodes" aria-hidden="true"><i /><i /><i /><i /><i /><b>AI</b></div>
  return <div className="art-score" aria-hidden="true"><small>LIVE MATCH / 01</small><strong>184<span>/ 6</span></strong><i>OVERS 18.4</i></div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null)

  return (
    <main className="buildverse">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Khushi Sharma home"><span className="brand-mark">K<span>.</span></span><span className="brand-name">KHUSHI SHARMA <i> / PORTFOLIO</i></span></a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {[['About','about'],['Skills','skills'],['Projects','projects'],['Journey','journey']].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>LET'S CONNECT <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE UNDERGRADUATE · JAIPUR, INDIA</div>
          <p className="hero-kicker">A DIGITAL WORLD, BUILT WITH CURIOSITY.</p>
          <h1>Khushi<br /><span>Sharma</span><b>.</b></h1>
          <div className="hero-role">FULL-STACK DEVELOPER <i>✳</i> CREATIVE BUILDER</div>
          <p className="hero-description">I turn ideas into useful digital experiences — from thoughtful interfaces to the systems working behind them. Explore the things I'm learning, designing and building.</p>
          <div className="hero-actions"><a className="primary-button" href="#projects">ENTER THE PROJECT GALLERY <ArrowUpRight size={16} /></a><a className="text-button" href="#about">MEET THE BUILDER <ArrowDown size={15} /></a></div>
          <div className="hero-socials"><a href="https://github.com/khushi-sharma-123" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><span /> <small>IDEAS INTO INTERFACES. SYSTEMS INTO REALITY.</small></div>
        </div>
        <div className="hero-stage">
          <div className="stage-index">FIG. 001 <span>— THE BUILDER</span></div>
          <div className="stage-grid" />
          <div className="stage-glow" />
          <div className="scene-frame"><Canvas camera={{ position: [0, 0, 6.8], fov: 39 }} dpr={[1, 1.7]} gl={{ antialias: true, alpha: true }}><Scene /></Canvas></div>
          <div className="stage-caption"><span>01 / FORM STUDY</span><span>INTERACTIVE OBJECT · 3D</span></div>
          <div className="stage-coordinate">26° 54' N<br />75° 47' E</div>
          <div className="stage-side-note">DESIGNING · BUILDING · LEARNING</div>
          <div className="portrait-card"><img src="/khushi-portrait.jpg" alt="Portrait of Khushi Sharma" /><span>THE PERSON<br /><b>BEHIND THE BUILDS</b></span></div>
          <div className="orbit-label">MOVE YOUR POINTER TO EXPLORE ↗</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><i /><span>01 — 05</span></div>
      </section>

      <section className="intro-section content-shell" id="about">
        <div className="section-meta"><span>01 / THE PERSON</span><span>A LITTLE CONTEXT</span></div>
        <div className="intro-layout"><h2>Curious by nature.<br /><em>Builder by choice.</em></h2><div className="intro-copy"><p>I'm a Computer Science undergraduate at JECRC and a full-stack developer who enjoys turning ideas into working products. I like understanding how things fit together — from the interface someone touches to the systems that make it work.</p><p>I'm currently exploring full-stack engineering, AI-powered tools and better ways to build for the web.</p><span className="hand-note">Always learning. Always making. ↗</span></div></div>
      </section>

      <section className="skills-section content-shell" id="skills">
        <div className="section-meta"><span>02 / THE ENGINEERING CORE</span><span>TOOLS IN MY WORKBENCH</span></div>
        <div className="section-heading-row"><h2>My working<br /><em>vocabulary.</em></h2><p>Technologies are tools. The interesting part is what you make with them.</p></div>
        <div className="skill-world">{skills.map((group, index) => <article className={`skill-cluster cluster-${index + 1}`} key={group.group}><span className="cluster-number">0{index + 1}</span><h3>{group.group}</h3><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="projects-section content-shell" id="projects">
        <div className="section-meta"><span>03 / SELECTED BUILDS</span><span>FOUR PROJECT STORIES</span></div>
        <div className="section-heading-row"><h2>Ideas, made<br /><em>tangible.</em></h2><p>Each project started with a question. Open one to explore the problem, the decisions and the work behind it.</p></div>
        <div className="project-gallery">{projects.map(project => <button className={`project-card project-${project.number}`} key={project.number} onClick={() => setSelectedProject(project)}><div className={`project-art art-${project.visual}`}><ProjectArtwork type={project.visual} /><span className="project-card-index">{project.number} / 04</span><span className="project-card-open"><ArrowUpRight size={20} /></span></div><div className="project-card-info"><div><span>{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p></div><b>{project.status.toUpperCase()}</b></div></button>)}</div>
      </section>

      <section className="journey-section content-shell" id="journey">
        <div className="section-meta"><span>04 / THE JOURNEY</span><span>LEARNING THROUGH DOING</span></div>
        <div className="section-heading-row"><h2>In progress.<br /><em>By design.</em></h2><p>A growing collection of experiences, lessons and milestones that shape the way I build.</p></div>
        <div className="journey-track">
          <article><span>2025 · 02 MONTHS</span><h3>Full Stack Developer Intern</h3><b>Helpful Insight · Jaipur</b><p>Worked across frontend and backend development on a job application tracking system.</p></article>
          <article><span>2025 · 01 MONTH</span><h3>Frontend Developer Intern</h3><b>CodeSoft · Remote</b><p>Built responsive interfaces using HTML, CSS and JavaScript.</p></article>
          <article><span>2024 — 2028</span><h3>B.Tech · Computer Science</h3><b>JECRC · Jaipur</b><p>Building a foundation in computer science, software engineering and problem solving.</p></article>
          <article><span>RECOGNITION</span><h3>Top 3 · JTechatrix Hackathon</h3><b>Team achievement</b><p>Recognized for collaborative problem solving and building under constraints.</p></article>
        </div>
      </section>

      <section className="contact-section content-shell" id="contact">
        <div className="contact-orb"><div /><div /><div /></div>
        <div className="section-meta"><span>05 / THE NEXT BUILD</span><span>OPEN TO GOOD CONVERSATIONS</span></div>
        <h2>Have an idea?<br /><em>Let's make it real.</em></h2>
        <p>I'm interested in opportunities to learn, collaborate and build thoughtful products with people who care about the details.</p>
        <a className="primary-button" href="mailto:khushisharna.1705@gmail.com">START A CONVERSATION <ArrowUpRight size={16} /></a>
        <div className="contact-links"><a href="mailto:khushisharna.1705@gmail.com">EMAIL <ExternalLink size={13} /></a><a href="https://github.com/khushi-sharma-123" target="_blank" rel="noreferrer">GITHUB <ExternalLink size={13} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN <ExternalLink size={13} /></a></div>
      </section>

      {selectedProject && <div className="project-overlay" role="presentation" onClick={() => setSelectedProject(null)}><section className="project-detail" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={event => event.stopPropagation()}><button className="detail-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X /></button><div className="detail-topline">{selectedProject.number} / PROJECT CASE FILE <span>{selectedProject.status.toUpperCase()}</span></div><ProjectArtwork type={selectedProject.visual} /><p className="detail-category">{selectedProject.category}</p><h2 id="detail-title">{selectedProject.title}</h2><p className="detail-summary">{selectedProject.summary}</p><h3>THE BUILD</h3><p className="detail-body">{selectedProject.details}</p><h3>FEATURES & CONTRIBUTIONS</h3><ul>{selectedProject.features.map(feature => <li key={feature}>{feature}</li>)}</ul><h3>TECHNOLOGY STACK</h3><div className="detail-stack">{selectedProject.stack.map(item => <span key={item}>{item}</span>)}</div><div className="detail-links"><span>LIVE DEMO & SOURCE REPOSITORY LINKS WILL BE ADDED HERE.</span></div></section></div>}

      <footer className="site-footer"><span>© 2026 KHUSHI SHARMA</span><span>DESIGNED AS A WORK IN PROGRESS <i>✳</i></span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  )
}

export default App
