import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  ArrowDown,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const nexoraTeam = [
  {
    name: 'Jay Sharma',
    role: 'Co-Founder',
    intro: "Meet Jay Sharma, Co-Founder of Nexora. As a key part of the founding team, Jay contributes to shaping the startup's direction and bringing its vision to life. His involvement supports the development and growth of Nexora as it works towards building a technology-driven academic support ecosystem.",
    responsibilities: ['Co-founding and strategic development.', 'Supporting the overall startup vision.', 'Contributing to business and product decisions.', 'Collaborating on organisational development.', 'Supporting the growth and direction of Nexora.'],
    work: 'Contributes to Nexora’s founding direction, strategic development, and organisational growth.',
  },
  {
    name: 'M. Mustafa',
    role: 'AI & Frontend Lead',
    intro: "Meet M. Mustafa, the technical mind behind Nexora's AI and frontend development. He focuses on transforming product ideas into functional digital experiences, working across intelligent systems and user-facing interfaces to shape how students interact with the platform.",
    responsibilities: ['AI feature development.', 'Frontend architecture and implementation.', 'Interactive user interface development.', 'AI integration into the Nexora platform.', 'Improving the student-facing digital experience.', 'Technical collaboration on product development.'],
    work: 'Develops Nexora’s AI features and frontend experience, including interface implementation and AI integration.',
  },
  {
    name: 'Priya Ingale',
    role: 'Backend Engineer',
    intro: 'Meet Priya Ingale, Backend Engineer at Nexora. She works on the technical foundation that supports the platform, focusing on backend development and the systems responsible for making the platform’s functionality work reliably.',
    responsibilities: ['Backend development.', 'Server-side functionality.', 'API and application integration.', 'Database-related development.', 'Supporting platform architecture.', 'Backend collaboration with the frontend and AI development work.'],
    work: 'Builds and supports Nexora’s server-side systems, integrations, database functionality, and platform architecture.',
  },
  {
    name: 'Isha Sarda',
    role: 'Operations Manager',
    intro: 'Meet Isha Sarda, Operations Manager at Nexora. She contributes to the organisational side of the initiative, helping coordinate activities, maintain structured workflows, and support smooth collaboration across the team.',
    responsibilities: ['Operational coordination.', 'Team organisation.', 'Workflow management.', 'Supporting internal communication.', 'Coordinating organisational activities.', 'Helping maintain operational efficiency.'],
    work: 'Coordinates Nexora’s team activities, workflows, internal communication, and organisational operations.',
  },
  {
    name: 'Rakesh Shah',
    role: 'Onboarding & Community Manager',
    intro: 'Meet Rakesh Shah, Onboarding & Community Manager at Nexora. He is associated with the student-facing and community side of the initiative, helping shape the experience through which students connect with Nexora and become part of its learning ecosystem.',
    responsibilities: ['Student onboarding coordination.', 'Community engagement.', 'Supporting student communication.', 'Helping create a welcoming onboarding experience.', 'Supporting community development.', 'Contributing to student engagement initiatives.'],
    work: 'Supports Nexora’s student onboarding, community engagement, communication, and engagement initiatives.',
  },
]

const projects = [
  { title: 'Student Management System', tech: 'C++', index: '01', detail: 'A C++ system focused on organizing student information and management workflows.' },
  { title: 'Bank Management System', tech: 'C++', index: '02', detail: 'A C++ application exploring account operations and core banking management concepts.' },
  { title: 'Library Management System', tech: 'C++', index: '03', detail: 'A C++ project built around the fundamentals of library records and resource management.' },
  { title: 'Quiz / Tic-Tac-Toe', tech: 'C++', index: '04', detail: 'Interactive C++ games exploring logic, user input, and console-based application design.' },
  { title: 'Nexora', tech: 'Education technology', index: '05', detail: 'An education-focused initiative making guidance and mentorship more accessible through technology and AI-assisted systems.' },
]

const experience = [
  { date: 'Completed', title: 'C++ Programming Intern', place: 'Thiranex', points: ['Student Management System', 'Bank Management System', 'Library Management System', 'Quiz Game / Tic-Tac-Toe'] },
  { date: 'Programme', title: 'Virtual Content Development Intern', place: 'YuvaIntern', points: [] },
  { date: 'Internship', title: 'YIIC 7.0 Internship Programme', place: 'Scaler', points: [] },
]

const journey = [
  { year: '2026', title: 'Higher Secondary Certificate', place: 'Shri Manoharrao Naik Junior College, Pardi, Pusad, Maharashtra', tone: 'academic' },
  { year: 'Now', title: 'B.Tech — Computer Science & Engineering', place: 'G.H. Raisoni College of Engineering & Management, Nagpur', tone: 'academic' },
  { year: 'Build', title: 'C++ & Software Development', place: 'Professional internships and project work', tone: 'technical' },
  { year: 'Lead', title: 'President — Unison Music Club', place: 'Leadership, coordination and creative community', tone: 'leadership' },
  { year: 'Founder', title: 'Founder & CEO — Nexora', place: 'Education, mentorship and AI-assisted academic support', tone: 'venture' },
]

function App() {
  const [intro, setIntro] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [expanded, setExpanded] = useState<number | null>(null)
  const [selectedTeam, setSelectedTeam] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorLabelRef = useRef<HTMLSpanElement>(null)
  const { scrollYProgress } = useScroll()
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = new Lenis({ duration: reduced ? 0 : 1.12, smoothWheel: !reduced })
    let raf = 0
    const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(element,
          { y: 56, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } })
      })
      gsap.utils.toArray<HTMLElement>('[data-line]').forEach((element) => {
        gsap.fromTo(element, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: element, start: 'top 82%' } })
      })
    })

    return () => { cancelAnimationFrame(raf); lenis.destroy(); ctx.revert() }
  }, [])

  useEffect(() => {
    const cursor = cursorRef.current
    const label = cursorLabelRef.current
    if (!cursor) return
    const move = (event: MouseEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
    }
    const enter = (event: Event) => {
      const target = event.currentTarget as HTMLElement
      cursor.classList.add('active')
      if (label) label.textContent = target.dataset.cursor || 'VIEW'
    }
    const leave = () => {
      cursor.classList.remove('active')
      if (label) label.textContent = ''
    }
    window.addEventListener('mousemove', move)
    document.querySelectorAll('[data-cursor]').forEach((element) => {
      element.addEventListener('mouseenter', enter)
      element.addEventListener('mouseleave', leave)
    })
    return () => {
      window.removeEventListener('mousemove', move)
      document.querySelectorAll('[data-cursor]').forEach((element) => {
        element.removeEventListener('mouseenter', enter)
        element.removeEventListener('mouseleave', leave)
      })
    }
  }, [intro])

  useEffect(() => {
    if (!intro) return
    const timer = window.setTimeout(() => setIntro(false), 6200)
    return () => window.clearTimeout(timer)
  }, [intro])

  useEffect(() => {
    if (selectedTeam === null) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedTeam(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedTeam])

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {intro && (
        <motion.div
          className="intro"
          initial={{ clipPath: 'inset(0 0 0 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] } }}
        >
          <motion.div className="intro-topline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
            <span>KAUSTUBH RATHI / 2026</span><span>Digital Universe</span>
          </motion.div>
          <button className="skip" onClick={() => setIntro(false)} aria-label="Skip introduction">Skip <span /></button>
          <div className="intro-grid" />
          <motion.div
            className="intro-coordinate intro-coordinate-left"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="intro-coordinate intro-coordinate-right"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.7, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="intro-scan"
            initial={{ y: '-100%' }}
            animate={{ y: '1100%' }}
            transition={{ delay: 0.9, duration: 3.8, ease: [0.65, 0, 0.35, 1] }}
          />
          <div className="intro-orb" aria-hidden="true">
            <motion.div className="intro-orb-core" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
              <span className="intro-orb-crosshair" />
            </motion.div>
            <motion.div className="intro-orb-ring ring-one" initial={{ scale: 0.4, opacity: 0, rotate: 20 }} animate={{ scale: 1, opacity: 1, rotate: 380 }} transition={{ delay: 0.25, duration: 2.8, ease: 'easeOut' }} />
            <motion.div className="intro-orb-ring ring-two" initial={{ scale: 0.5, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: -390 }} transition={{ delay: 0.35, duration: 3.2, ease: 'easeOut' }} />
          </div>
          <div className="intro-particles" aria-hidden="true">
            {Array.from({ length: 22 }).map((_, index) => <i key={index} />)}
          </div>
          <div className="intro-name">
            <div className="intro-name-line">
              <motion.span initial={{ y: '115%', rotate: 3 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}>KAUSTUBH</motion.span>
            </div>
            <div className="intro-name-line intro-name-outline">
              <motion.span initial={{ y: '115%', rotate: -3 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}>RATHI</motion.span>
            </div>
          </div>
          <motion.div className="intro-caption" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 0.8 }}>
            <span>01 — 05</span>
            <p>Building ideas. Engineering possibilities. Creating impact.</p>
          </motion.div>
          <motion.div className="intro-progress" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.2, duration: 5, ease: 'linear' }} />
        </motion.div>
      )}

      <div ref={cursorRef} className="custom-cursor" aria-hidden="true"><span ref={cursorLabelRef} /></div>
      <motion.div className="scroll-progress" style={{ scaleX: lineScale }} />

      <header className="nav">
        <button className="brand" onClick={() => scrollTo('#home')} aria-label="Go to home">
          <span className="brand-mark" aria-hidden="true"><i /></span><small>Portfolio / 2026</small>
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {['About', 'Journey', 'Nexora', 'Work', 'Contact'].map((item) => (
            <button key={item} onClick={() => scrollTo(`#${item.toLowerCase()}`)}>{item}</button>
          ))}
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="orbit orbit-one"><span /></div>
          <div className="orbit orbit-two"><span /></div>
          <div className="identity-orb" data-cursor="EXPLORE" aria-hidden="true">
            <div className="orb-core"><span /></div>
            <div className="orb-ring ring-a" />
            <div className="orb-ring ring-b" />
          </div>
          <motion.div className="hero-kicker" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.7 }}>
            <span className="status-dot" /> Available for meaningful work
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.82, duration: 1, ease: [0.16, 1, 0.3, 1] }}>
            <span>KAUSTUBH</span><span>RATHI</span>
          </motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.15, duration: 0.8 }}>
            <p>Computer Science Student. Builder. Founder. Future-focused Engineer.</p>
            <p className="statement">Exploring the intersection of technology, intelligence, and innovation.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollTo('#journey')} data-cursor="EXPLORE">Explore my journey <ArrowDown size={17} /></button>
              <button className="text-button" onClick={() => scrollTo('#work')} data-cursor="VIEW">Discover my work</button>
              <button className="text-button" onClick={() => scrollTo('#contact')} data-cursor="HELLO">Connect with me</button>
            </div>
          </motion.div>
        </section>

        <section className="about section" id="about">
          <div className="section-label" data-reveal><span>01</span> About</div>
          <div className="about-layout">
            <h2 data-reveal>Ideas become meaningful when they become <em>solutions.</em></h2>
            <div className="about-copy" data-reveal>
              <p>I am <strong>Kaustubh Hitendra Rathi</strong>, a Computer Science and Engineering student at G.H. Raisoni College of Engineering &amp; Management, Nagpur.</p>
              <p>My interests span artificial intelligence, software engineering, programming, product development, entrepreneurship, emerging technologies, and innovation.</p>
              <div className="interest-tags">
                {['AI', 'Software', 'Product', 'Entrepreneurship', 'Innovation'].map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="journey section" id="journey">
          <div className="section-label" data-reveal><span>02</span> Journey through time</div>
          <div className="journey-track" data-reveal>
            {journey.map((item, index) => (
              <motion.article key={item.title} className={`journey-card ${item.tone}`} whileHover={{ y: -10 }} data-cursor="OPEN">
                <div className="journey-year">{item.year}</div>
                <span className="journey-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="experience section">
          <div className="section-label" data-reveal><span>03</span> Experience</div>
          <div className="experience-list">
            {experience.map((item, index) => (
              <div className="experience-row" key={item.place} data-reveal>
                <button className="experience-toggle" onClick={() => setExpanded(expanded === index ? null : index)} aria-expanded={expanded === index}>
                  <span className="exp-date">{item.date}</span>
                  <span className="exp-title">{item.place}<small>{item.title}</small></span>
                  <span className="exp-plus">{expanded === index ? '−' : '+'}</span>
                </button>
                {expanded === index && item.points.length > 0 && (
                  <motion.div className="exp-details" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
                    {item.points.map((point) => <span key={point}>{point}</span>)}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="nexora section" id="nexora">
          <div className="nexora-noise" />
          <div className="section-label light" data-reveal><span>04</span> Founder showcase</div>
          <div className="nexora-heading" data-reveal>
            <div className="nexora-brand">
              <small>FOUNDER &amp; CEO</small>
              <img src="/nexora-logo-header.png" alt="Nexora" />
            </div>
            <a href="https://nexoraedu.live" target="_blank" rel="noreferrer" className="visit-link" data-cursor="VISIT">Visit Nexora <ArrowUpRight /></a>
          </div>
          <div className="nexora-showcase" data-reveal>
            <div className="nexora-copy">
              <p className="eyebrow">Education technology, reimagined</p>
              <h3>Guidance that meets ambition.</h3>
              <p>Nexora is working towards making academic guidance and mentorship more accessible through technology and AI-assisted systems.</p>
              <ul>
                {['AI-assisted student support', 'Student and mentor dashboards', 'Academic assistance', 'Human mentor escalation', 'Student safety mechanisms'].map((item) => (
                  <li key={item}><span />{item}</li>
                ))}
              </ul>
            </div>
            <div className="dashboard" data-cursor="PRODUCT">
              <div className="dashboard-bar"><span /><span /><span /><small>NEXORA / DASHBOARD</small></div>
              <div className="dashboard-body">
                <aside><div className="dash-logo">N</div>{[1, 2, 3, 4].map((item) => <i key={item} />)}</aside>
                <div className="dash-main">
                  <p>Good morning, student</p>
                  <h4>Your learning direction</h4>
                  <div className="dash-grid">
                    <div><Sparkles /><span>AI Guidance</span><strong>Explore</strong></div>
                    <div><Users /><span>Mentor Space</span><strong>Connect</strong></div>
                  </div>
                  <div className="dash-panel"><small>Academic progress</small><div className="dash-chart"><i /><i /><i /><i /><i /><i /></div></div>
                </div>
              </div>
            </div>
          </div>
          <div className="team" data-reveal>
            <p>THE PEOPLE BEHIND NEXORA</p>
            <div className="team-grid">
              {nexoraTeam.map((member, index) => (
                <motion.button
                  type="button"
                  className={`team-card team-card-${index + 1}`}
                  key={member.name}
                  layoutId={`nexora-team-profile-${index}`}
                  onClick={() => setSelectedTeam(index)}
                  aria-label={`Open profile for ${member.name}, ${member.role}`}
                  whileHover={{ y: -8, rotateX: -2, rotateY: index % 2 === 0 ? 3 : -3 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  onMouseMove={(event) => {
                    const rect = event.currentTarget.getBoundingClientRect()
                    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
                    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
                  }}
                  data-cursor="PROFILE"
                >
                  <span>0{index + 1}</span>
                  <div className="team-card-orb"><i /><b>{member.name.split(' ').map((part) => part[0]).join('')}</b></div>
                  <h4>{member.name}</h4>
                  <p>{member.role}</p>
                  <i className="team-card-arrow"><ArrowUpRight /></i>
                </motion.button>
              ))}
            </div>
          </div>
          <AnimatePresence>
            {selectedTeam !== null && (
              <motion.div
                className="team-profile-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) setSelectedTeam(null)
                }}
              >
                <motion.article
                  className={`team-profile team-profile-${selectedTeam + 1}`}
                  layoutId={`nexora-team-profile-${selectedTeam}`}
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${nexoraTeam[selectedTeam].name} profile`}
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 24, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                >
                  <div className="team-profile-glow" />
                  <button className="team-profile-close" type="button" onClick={() => setSelectedTeam(null)} aria-label="Close profile">
                    <X />
                  </button>
                  <div className="team-profile-top">
                    <motion.div
                      className="team-profile-monogram"
                      initial={{ scale: 0.7, rotate: -8, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{ delay: 0.12, type: 'spring', stiffness: 180 }}
                    >
                      {nexoraTeam[selectedTeam].name.split(' ').map((part) => part[0]).join('')}
                    </motion.div>
                    <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.16 }}>
                      <span>0{selectedTeam + 1} / Nexora Team</span>
                      <h3>{nexoraTeam[selectedTeam].name}</h3>
                      <p>{nexoraTeam[selectedTeam].role}</p>
                    </motion.div>
                  </div>
                  <div className="team-profile-content">
                    {([
                      ['Personal introduction', nexoraTeam[selectedTeam].intro],
                      ['Role at Nexora', nexoraTeam[selectedTeam].role],
                      ['Responsibilities', nexoraTeam[selectedTeam].responsibilities],
                      ['Work & contributions', nexoraTeam[selectedTeam].work],
                    ] as [string, string | string[]][]).map(([label, text], index) => (
                      <motion.section
                        key={label}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.22 + index * 0.07 }}
                      >
                        <span>{label}</span>
                        {Array.isArray(text) ? (
                          <ul className="team-profile-responsibilities">
                            {text.map((item, responsibilityIndex) => (
                              <motion.li
                                key={item}
                                initial={{ x: 12, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.42 + responsibilityIndex * 0.055 }}
                              >
                                {item}
                              </motion.li>
                            ))}
                          </ul>
                        ) : (
                          <p>{text}</p>
                        )}
                      </motion.section>
                    ))}
                  </div>
                  <div className="team-profile-switcher" aria-label="Team member profiles">
                    {nexoraTeam.map((member, index) => (
                      <button
                        type="button"
                        key={member.name}
                        className={selectedTeam === index ? 'active' : ''}
                        onClick={() => selectedTeam === index ? setSelectedTeam(null) : setSelectedTeam(index)}
                        aria-label={`${selectedTeam === index ? 'Close' : 'Open'} profile for ${member.name}`}
                      >
                        <span>0{index + 1}</span>{member.name}
                      </button>
                    ))}
                  </div>
                </motion.article>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <section className="work section" id="work">
          <div className="section-label" data-reveal><span>05</span> Project lab</div>
          <div className="projects">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card${project.title === 'Nexora' ? ' nexora-project' : ''}`}
                key={project.title}
                whileHover={{ y: -8, scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                data-cursor={project.title === 'Nexora' ? 'VISIT' : 'EXPAND'}
              >
                <button
                  className="project-inner"
                  onClick={() => {
                    if (project.title === 'Nexora') {
                      window.open('https://nexoraedu.live', '_blank', 'noopener,noreferrer')
                    } else {
                      setExpanded(expanded === index + 10 ? null : index + 10)
                    }
                  }}
                  aria-expanded={project.title === 'Nexora' ? undefined : expanded === index + 10}
                >
                  <span className="project-index">{project.index}</span>
                  <div className="project-orbit"><div /><span /></div>
                  <div className="project-meta"><span>{project.tech}</span><h3>{project.title}</h3></div>
                  <ArrowUpRight className="project-arrow" />
                </button>
                {expanded === index + 10 && <motion.div className="project-detail" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{project.detail}</motion.div>}
              </motion.article>
            ))}
          </div>
        </section>

        <section className="beyond section">
          <div className="section-label" data-reveal><span>06</span> Beyond the code</div>
          <div className="beyond-layout">
            <div className="music-art" data-reveal>
              <div className="vinyl"><div /><span /></div>
              <div className="music-lines">{Array.from({ length: 16 }).map((_, index) => <i key={index} />)}</div>
            </div>
            <div className="beyond-copy" data-reveal>
              <p className="eyebrow">Leadership &amp; creativity</p>
              <h2>Unison<br /><em>Music Club</em></h2>
              <p>Previous role: <strong>President</strong>. A chapter shaped by leadership, coordination, teamwork, communication, and creativity.</p>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-label" data-reveal><span>07</span> Skills &amp; interests</div>
          <div className="skills-layout">
            <h2 data-reveal>Always learning.<br /><em>Always building.</em></h2>
            <div className="skill-cloud" data-reveal>
              {['C++', 'Programming fundamentals', 'AI', 'Software Engineering', 'Web Development', 'AI-assisted development', 'Product development', 'Leadership', 'Entrepreneurship', 'Communication', 'Creative thinking', 'Formula 1', 'Ferrari', 'Charles Leclerc', 'Music', 'Digital design', 'Innovation'].map((skill, index) => (
                <span key={skill} style={{ '--i': index } as CSSProperties}>{skill}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="desk section">
          <div className="section-label" data-reveal><span>08</span> My digital desk</div>
          <div className="desk-stage" data-reveal>
            <div className="code-window">
              <div className="window-bar"><span /><span /><span /><small>journey.cpp</small></div>
              <pre><code><b>01</b>  <span>#include</span> &lt;future&gt;{'\n'}
<b>02</b>{'\n'}<b>03</b>  <i>while</i> (curious) {'{\n'}
<b>04</b>    learn();{'\n'}<b>05</b>    build();{'\n'}<b>06</b>    <em>createImpact();</em>{'\n'}<b>07</b>  {'}'}</code></pre>
            </div>
            <div className="terminal-window">
              <div className="terminal-top"><span>TERMINAL</span><small>● online</small></div>
              <p><b>kr@portfolio</b>:~$ currently exploring</p>
              <span>AI-assisted development_</span>
            </div>
            <div className="desk-note"><Cpu /><span>Currently exploring</span><strong>Artificial Intelligence<br />Product Development<br />Web Engineering</strong></div>
          </div>
        </section>

        <section className="philosophy">
          <motion.h2 initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            Don't just learn technology.<br /><em>Build with it.</em>
          </motion.h2>
          <div className="philosophy-grid" />
        </section>

        <section className="contact section" id="contact">
          <div className="section-label light" data-reveal><span>09</span> Contact</div>
          <div className="contact-layout">
            <div data-reveal>
              <p className="eyebrow">Start a conversation</p>
              <h2>Let's create<br />something that <em>matters.</em></h2>
            </div>
            <form onSubmit={submitForm} data-reveal>
              <label><span>Name</span><input name="name" required placeholder="Your name" /></label>
              <label><span>Email</span><input name="email" type="email" required placeholder="you@example.com" /></label>
              <label><span>Message</span><textarea name="message" required rows={4} placeholder="Tell me what you're building..." /></label>
              <button type="submit" className="send-button">Send message <ArrowUpRight /></button>
              {submitted && <p className="form-status" role="status"><ShieldCheck size={18} /> Your message passed validation. Connect directly through LinkedIn until a public form endpoint is configured.</p>}
            </form>
          </div>
          <footer>
            <a href="https://linkedin.com/in/kaustubh-rathi-b4b21a322" target="_blank" rel="noreferrer"><ExternalLink /> LinkedIn</a>
            <a href="https://nexoraedu.live" target="_blank" rel="noreferrer"><ExternalLink /> Nexora</a>
            <button onClick={() => scrollTo('#home')}>Back to top <ArrowUpRight /></button>
          </footer>
        </section>
      </main>
    </>
  )
}

export default App
