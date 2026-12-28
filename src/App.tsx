import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, Sparkles, Html } from '@react-three/drei'
import type { Group, Mesh } from 'three'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X, Download, ExternalLink } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Music Streaming Platform',
    repositoryUrl: 'https://github.com/khushi-sharma-123/spotify-clone-fullstack',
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
    repositoryUrl: 'https://github.com/khushi-sharma-123/jobtrack',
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
    repositoryUrl: null,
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
    repositoryUrl: 'https://github.com/khushi-sharma-123/krikbuzz-live',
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

function ProjectPortal({ position, color, number, title, onSelect }: { position: [number, number, number], color: string, number: string, title: string, onSelect: () => void }) {
  const portal = useRef<Group>(null)
  useFrame((state) => {
    if (portal.current) {
      portal.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6 + Number(number)) * 0.12
      portal.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + Number(number)) * 0.07
    }
  })
  return (
    <group ref={portal} position={position} onClick={(event) => { event.stopPropagation(); onSelect() }}>
      <mesh>
        <boxGeometry args={[1.05, 0.72, 0.08]} />
        <meshStandardMaterial color="#202522" metalness={0.55} roughness={0.3} emissive={color} emissiveIntensity={0.13} />
      </mesh>
      <mesh position={[0, 0, 0.052]}>
        <planeGeometry args={[0.91, 0.58]} />
        <meshBasicMaterial color="#101714" />
      </mesh>
      <mesh position={[0, 0, 0.065]}>
        <torusGeometry args={[0.51, 0.018, 8, 48]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[-0.34, 0.19, 0.075]}>
        <circleGeometry args={[0.045, 20]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <Html position={[0, -0.02, 0.09]} center distanceFactor={7} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
        <div className="portal-screen-label"><b>{number}</b><span>{title}</span></div>
      </Html>
      <mesh position={[0, 0, 0.11]} onClick={(event) => { event.stopPropagation(); onSelect() }}>
        <planeGeometry args={[1.05, 0.72]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  )
}

function Workstation({ onSelect }: { onSelect: (project: typeof projects[number]) => void }) {
  const laptop = useRef<Group>(null)
  const screenGlow = useRef<Mesh>(null)
  useFrame((state) => {
    if (laptop.current) {
      laptop.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.08 + state.pointer.x * 0.06
      laptop.current.rotation.x = -0.06 + state.pointer.y * 0.035
    }
    if (screenGlow.current) screenGlow.current.material.opacity = 0.45 + Math.sin(state.clock.elapsedTime * 1.4) * 0.12
  })
  return (
    <>
      <group ref={laptop} position={[0, -0.92, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow>
          <boxGeometry args={[2.65, 0.12, 1.72]} />
          <meshStandardMaterial color="#a8b5b3" metalness={0.88} roughness={0.24} />
        </mesh>
        <mesh position={[0, 0.64, -0.66]} rotation={[-0.12, 0, 0]} castShadow>
          <boxGeometry args={[2.62, 1.65, 0.1]} />
          <meshStandardMaterial color="#899b9b" metalness={0.82} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.64, -0.601]} rotation={[-0.12, 0, 0]}>
          <planeGeometry args={[2.42, 1.44]} />
          <meshBasicMaterial color="#0a171b" />
        </mesh>
        <mesh ref={screenGlow} position={[0, 0.64, -0.59]} rotation={[-0.12, 0, 0]}>
          <planeGeometry args={[2.35, 1.37]} />
          <meshBasicMaterial color="#17353a" transparent opacity={0.5} />
        </mesh>
        {Array.from({ length: 7 }, (_, i) => (
          <mesh key={i} position={[-0.82 + (i % 3) * 0.22, 0.93 - Math.floor(i / 3) * 0.22, -0.575]} rotation={[-0.12, 0, 0]}>
            <boxGeometry args={[0.13, 0.025, 0.008]} />
            <meshBasicMaterial color={i % 2 ? "#f28a45" : "#9cc9dc"} />
          </mesh>
        ))}
        <mesh position={[0, -0.108, 0.15]}>
          <boxGeometry args={[0.48, 0.012, 0.32]} />
          <meshStandardMaterial color="#657371" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
      <ProjectPortal position={[-2.15, 0.92, 0.1]} color="#f28a45" number="01" title="MUSIC" onSelect={() => onSelect(projects[0])} />
      <ProjectPortal position={[2.05, 1.08, -0.1]} color="#9cc9dc" number="02" title="JOB TRACKER" onSelect={() => onSelect(projects[1])} />
      <ProjectPortal position={[-2.05, -0.72, 0.35]} color="#c59be8" number="03" title="AI AGENTS" onSelect={() => onSelect(projects[2])} />
      <ProjectPortal position={[2.1, -0.72, 0.35]} color="#a4c99b" number="04" title="KRIKBUZZ" onSelect={() => onSelect(projects[3])} />
      <mesh position={[0, -1.38, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.5, 4.5]} />
        <meshBasicMaterial color="#f28a45" transparent opacity={0.035} />
      </mesh>
    </>
  )
}

function Scene({ onSelect }: { onSelect: (project: typeof projects[number]) => void }) {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 5]} intensity={2.1} color="#fff0dc" />
      <pointLight position={[-3, 1, 3]} intensity={18} color="#ef7135" distance={8} />
      <pointLight position={[3, 2, -2]} intensity={16} color="#8bc8df" distance={8} />
      <Suspense fallback={null}>
        <Environment preset="city" />
        <Float speed={0.8} rotationIntensity={0.04} floatIntensity={0.1}>
          <Workstation onSelect={onSelect} />
        </Float>
      </Suspense>
      <Sparkles count={65} scale={[7, 5, 3]} size={1.4} speed={0.18} color="#d8c9b5" opacity={0.5} />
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
          <div className="stage-index">FIG. 001 <span>— THE WORKSPACE</span></div>
          <div className="stage-grid" />
          <div className="stage-glow" />
          <div className="scene-frame"><Canvas camera={{ position: [0, 0, 8.2], fov: 43 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}><Scene onSelect={setSelectedProject} /></Canvas></div>
          <div className="stage-caption"><span>01 / THE DEVELOPER DESK</span><span>SELECT A PROJECT PORTAL ↗</span></div>
          <div className="stage-coordinate">26° 54' N<br />75° 47' E</div>
          <div className="stage-side-note">DESIGNING · BUILDING · LEARNING</div>
          <div className="portrait-card"><img src="/My%20Portfolio%20Image.jpeg" alt="Portrait of Khushi Sharma" /><span>THE PERSON<br /><b>BEHIND THE BUILDS</b></span></div>
          <div className="orbit-label">CLICK A PROJECT PORTAL TO OPEN ITS CASE FILE ↗</div>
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

      {selectedProject && <div className="project-overlay" role="presentation" onClick={() => setSelectedProject(null)}><section className="project-detail" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={event => event.stopPropagation()}><button className="detail-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X /></button><div className="detail-topline">{selectedProject.number} / PROJECT CASE FILE <span>{selectedProject.status.toUpperCase()}</span></div><ProjectArtwork type={selectedProject.visual} /><p className="detail-category">{selectedProject.category}</p><h2 id="detail-title">{selectedProject.title}</h2><p className="detail-summary">{selectedProject.summary}</p><h3>THE BUILD</h3><p className="detail-body">{selectedProject.details}</p><h3>FEATURES & CONTRIBUTIONS</h3><ul>{selectedProject.features.map(feature => <li key={feature}>{feature}</li>)}</ul><h3>TECHNOLOGY STACK</h3><div className="detail-stack">{selectedProject.stack.map(item => <span key={item}>{item}</span>)}</div><div className="detail-links">{selectedProject.repositoryUrl ? <a href={selectedProject.repositoryUrl} target="_blank" rel="noreferrer">VIEW GITHUB REPOSITORY <ExternalLink size={14} /></a> : <span>GITHUB REPOSITORY NOT PUBLISHED YET</span>}<span className="detail-demo-note">LIVE DEMO LINK CAN BE ADDED LATER</span></div></section></div>}

      <footer className="site-footer"><span>© 2026 KHUSHI SHARMA</span><span>DESIGNED AS A WORK IN PROGRESS <i>✳</i></span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  )
}

export default App
