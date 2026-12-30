import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import './App.css'

const profile = {
  name: 'Vaddi Gowtham',
  shortName: 'Gowtham',
  role: 'Front-End UI & React Developer',
  location: 'Hyderabad, India',
  email: 'gowthamvaddi143@gmail.com',
  phone: '+91 81795 49120',
  phoneHref: 'tel:+918179549120',
  resumeHref: '/GOWTHAM_RESUME%20%283%29.pdf',
  resumeFileName: 'Vaddi-Gowtham-Resume.pdf',
  github: 'https://github.com/gowthamvaddi143-pixel',
  // Replace with your personal LinkedIn profile URL (e.g. https://www.linkedin.com/in/your-handle/)
  linkedin: 'https://www.linkedin.com/',
}

const navigation = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
]

const heroExpertise = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'React.js',
  'Redux',
  'Bootstrap',
  'Tailwind CSS',
]

const skillGroups = [
  {
    icon: 'bi-window',
    title: 'Front-End UI & React',
    className: 'skill-card--primary',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'TypeScript',
      'React.js',
      'Redux',
      'Axios',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    icon: 'bi-braces',
    title: 'Backend & APIs',
    className: 'skill-card--secondary',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
  },
  {
    icon: 'bi-tools',
    title: 'Tools & Workflow',
    className: 'skill-card--tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
]

const projects = [
  {
    number: '01',
    icon: 'bi-grid-1x2',
    title: 'UI Gallery',
    description:
      'A collection of responsive interface experiments focused on thoughtful layouts, clean typography, and reusable React components.',
    technologies: ['React.js', 'JavaScript', 'CSS3', 'Bootstrap'],
    variant: 'project-card--lavender',
    demoLink: null,
    repository: null,
  },
  {
    number: '02',
    icon: 'bi-check2-square',
    title: 'To-Do Application',
    description:
      'A responsive task manager with full create, read, update, and delete workflows powered by Redux global state and REST API integration.',
    technologies: ['React.js', 'Redux', 'Axios', 'REST APIs'],
    variant: 'project-card--peach',
    demoLink: null,
    repository: 'https://github.com/gowthamvaddi143-pixel/react-task-manager',
  },
  {
    number: '03',
    icon: 'bi-play-btn',
    title: 'React Video App',
    description:
      'A video-sharing web app with separate admin and user flows, video CRUD management, likes, comments, and MongoDB persistence.',
    technologies: ['React.js', 'Hooks', 'REST APIs', 'MongoDB'],
    variant: 'project-card--blue',
    demoLink: null,
    repository: 'https://github.com/gowthamvaddi143-pixel/video-project',
  },
]

function SocialLinks({ className = '', showLabels = false }) {
  return (
    <div className={`social-links ${className}`.trim()} aria-label="Social profiles">
      {showLabels && <span className="social-links-label">Connect with me</span>}
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        title="GitHub"
      >
        <i className="bi bi-github" aria-hidden="true" />
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        title="LinkedIn"
      >
        <i className="bi bi-linkedin" aria-hidden="true" />
      </a>
      <a
        href={`mailto:${profile.email}`}
        aria-label={`Email ${profile.email}`}
        title={profile.email}
      >
        <i className="bi bi-envelope" aria-hidden="true" />
      </a>
    </div>
  )
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function NavigationBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined

    const observedIds = ['home', ...navigation.map(([, section]) => section)]
    const sections = observedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)

        if (visibleSections[0]) {
          const id = visibleSections[0].target.id
          setActiveSection(id === 'home' ? '' : id)
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.2, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg container" aria-label="Main navigation">
        <a className="navbar-brand brand-mark" href="#home" onClick={() => setIsMenuOpen(false)}>
          <img className="brand-icon" src="/logo.jpg" width="35" height="35" alt="" />
          <span>{profile.shortName}<span className="brand-dot">.</span></span>
        </a>
        <button
          className="navbar-toggler menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <i className={`bi ${isMenuOpen ? 'bi-x-lg' : 'bi-list'}`} aria-hidden="true" />
        </button>
        <div
          className={`collapse navbar-collapse justify-content-end${isMenuOpen ? ' show' : ''}`}
          id="primary-navigation"
        >
          <ul className="navbar-nav align-items-lg-center gap-lg-4">
            {navigation.map(([label, section]) => (
              <li className="nav-item" key={section}>
                <a
                  className={`nav-link${activeSection === section ? ' active' : ''}`}
                  href={`#${section}`}
                  aria-current={activeSection === section ? 'location' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="nav-item">
              <a
                className="btn btn-dark nav-contact"
                href={profile.resumeHref}
                download={profile.resumeFileName}
                onClick={() => setIsMenuOpen(false)}
              >
                Resume <i className="bi bi-download" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="availability">
            <span className="availability-dot" />
            Open to Front-End UI &amp; React opportunities
          </span>
          <p className="hero-intro">Hello, I&apos;m</p>
          <h1>Vaddi<br /><span>{profile.shortName}.</span></h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-tagline">
            I craft clean, responsive, and user-friendly web interfaces using React.js, modern JavaScript, and thoughtful UI engineering.
          </p>
          <ul className="hero-expertise" aria-label="Core front-end skills">
            {heroExpertise.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="btn btn-dark btn-lg primary-button" href="#projects">
              View projects <i className="bi bi-arrow-down-right" aria-hidden="true" />
            </a>
            <a
              className="btn btn-outline-dark btn-lg resume-button"
              href={profile.resumeHref}
              download={profile.resumeFileName}
            >
              Download Resume <i className="bi bi-download" aria-hidden="true" />
            </a>
          </div>
          <SocialLinks className="hero-socials" showLabels />
        </div>
        <div className="hero-art" aria-label="Code editor preview introducing Vaddi Gowtham as a Front-End UI and React Developer" role="img">
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
          <div className="code-window">
            <div className="code-window-bar">
              <span /><span /><span />
              <small>developer.jsx</small>
            </div>
            <div className="code-content">
              <div><span className="code-muted">01</span> <span className="code-purple">const</span> developer = {'{'}</div>
              <div><span className="code-muted">02</span> &nbsp;name: <span className="code-green">&apos;{profile.name}&apos;</span>,</div>
              <div><span className="code-muted">03</span> &nbsp;role: <span className="code-green">&apos;Front-End UI &amp; React&apos;</span>,</div>
              <div><span className="code-muted">04</span> &nbsp;stack: <span className="code-green">&apos;React · Redux · TS&apos;</span></div>
              <div><span className="code-muted">05</span> {'}'}</div>
              <div className="code-spacer" />
              <div><span className="code-muted">06</span> <span className="code-purple">export default</span> developer</div>
            </div>
            <div className="code-window-footer">
              <span><i className="bi bi-check-circle-fill" aria-hidden="true" /> Ready to build</span>
              <span>React · UI Engineering</span>
            </div>
          </div>
          <div className="floating-note floating-note--top">
            <i className="bi bi-lightning-charge-fill" aria-hidden="true" />
            Clean &amp; responsive UI
          </div>
          <div className="floating-note floating-note--bottom">
            <span className="mini-avatar">G</span>
            <span>Based in<br /><strong>Hyderabad, IN</strong></span>
          </div>
          <span className="art-spark art-spark--one" aria-hidden="true">✳</span>
          <span className="art-spark art-spark--two" aria-hidden="true">✳</span>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="section section-about" id="about">
      <div className="container about-grid">
        <SectionHeading
          eyebrow="About me"
          title={<>Curious by nature.<br />Front-End by craft.</>}
        />
        <div className="about-copy">
          <p>
            I&apos;m a Front-End UI &amp; React Developer based in Madhapur, Hyderabad. I specialize in turning ideas into clean, responsive, and accessible web interfaces that feel fast and intuitive across every screen size.
          </p>
          <p>
            With hands-on skills in React.js, Redux, JavaScript (ES6+), TypeScript, Axios, and REST APIs—plus supporting experience with Node.js, Express.js, and MongoDB—I build maintainable components and connect front-end experiences seamlessly to backend services.
          </p>
          <div className="about-facts">
            <div>
              <span className="fact-icon"><i className="bi bi-mortarboard" aria-hidden="true" /></span>
              <span>
                <strong>B.Com (Honors) · 2024</strong>
                <small>Ideal College of Arts &amp; Science</small>
              </span>
            </div>
            <div>
              <span className="fact-icon"><i className="bi bi-geo-alt" aria-hidden="true" /></span>
              <span>
                <strong>{profile.location}</strong>
                <small>Open to Front-End &amp; React roles</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillsSection() {
  return (
    <section className="section section-skills" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="Skills &amp; tools"
          title="A toolkit for modern web UI."
          description="The front-end technologies, API integrations, and developer tools I use to ship responsive React applications."
        />
        <div className="row g-4 skill-grid">
          {skillGroups.map((group) => (
            <div className="col-md-6 col-lg-4" key={group.title}>
              <article className={`skill-card ${group.className} h-100`}>
                <div className="skill-card-heading">
                  <span className="skill-icon"><i className={`bi ${group.icon}`} aria-hidden="true" /></span>
                  <h3>{group.title}</h3>
                </div>
                <div className="skill-badges">
                  {group.skills.map((skill) => (
                    <span className="skill-badge" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  const projectCount = String(projects.length).padStart(2, '0')

  return (
    <section className="section section-projects" id="projects">
      <div className="container">
        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="Selected work"
            title="A few things I've built."
            description="Practical React projects focused on reusable UI components, state management, and REST API workflows."
          />
          <span className="project-count"><span>{projectCount}</span> projects</span>
        </div>
        <div className="row g-4 project-grid">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.number}>
              <article className={`project-card ${project.variant}`}>
                <div className="project-visual">
                  <span className="project-number">{project.number} / {projectCount}</span>
                  <div className="project-illustration" aria-hidden="true">
                    <i className={`bi ${project.icon}`} />
                  </div>
                  <span className="project-visual-label">Featured project</span>
                </div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.demoLink ? (
                      <a
                        className="project-btn project-btn--primary"
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo <i className="bi bi-arrow-up-right" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="project-btn project-btn--disabled" aria-disabled="true">
                        Demo soon
                      </span>
                    )}
                    {project.repository ? (
                      <a
                        className="project-btn project-btn--secondary"
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-github" aria-hidden="true" /> GitHub
                      </a>
                    ) : (
                      <span className="project-btn project-btn--disabled" aria-disabled="true">
                        Repo soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
    setSubmitError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.email.trim()) nextErrors.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) nextErrors.message = 'Please write a message.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }

    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!publicKey) {
      setSubmitError('The contact form is not configured yet. Please email me directly instead.')
      return
    }

    setIsSending(true)
    setSubmitError('')

    try {
      await emailjs.send(
        'service_lfp6rij',
        'template_z71id4i',
        {
          name: form.name.trim(),
          email: form.email.trim(),
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          message: form.message.trim(),
        },
        { publicKey },
      )
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS contact form submission failed.', error)
      setSubmitError('Your message could not be sent. Please try again or email me directly.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section className="section section-contact" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <SectionHeading
            eyebrow="Get in touch"
            title={<>Let&apos;s build<br />something great.</>}
            description="Hiring for a Front-End UI or React Developer role, or want to collaborate on a project? My inbox is open."
          />
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </a>
          <a className="contact-phone" href={profile.phoneHref}>{profile.phone}</a>
          <SocialLinks className="contact-socials" />
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {submitted && (
            <div className="alert alert-success success-alert" role="status">
              Thanks for reaching out! Your message has been sent.
            </div>
          )}
          {submitError && (
            <div className="alert alert-danger success-alert" role="alert">
              {submitError}{' '}
              <a href={`mailto:${profile.email}`}>Email me directly</a>.
            </div>
          )}
          <div className="mb-4">
            <label className="form-label" htmlFor="contact-name">Your name</label>
            <input
              className={`form-control${errors.name ? ' is-invalid' : ''}`}
              id="contact-name"
              name="name"
              type="text"
              placeholder="Jane Smith"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
            />
            {errors.name && <div className="invalid-feedback" id="contact-name-error">{errors.name}</div>}
          </div>
          <div className="mb-4">
            <label className="form-label" htmlFor="contact-email">Email address</label>
            <input
              className={`form-control${errors.email ? ' is-invalid' : ''}`}
              id="contact-email"
              name="email"
              type="email"
              placeholder="jane@example.com"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
            />
            {errors.email && <div className="invalid-feedback" id="contact-email-error">{errors.email}</div>}
          </div>
          <div className="mb-4">
            <label className="form-label" htmlFor="contact-message">Your message</label>
            <textarea
              className={`form-control${errors.message ? ' is-invalid' : ''}`}
              id="contact-message"
              name="message"
              rows="4"
              placeholder="Tell me a little about the role or project..."
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
            />
            {errors.message && <div className="invalid-feedback" id="contact-message-error">{errors.message}</div>}
          </div>
          <button className="btn btn-dark btn-lg primary-button submit-button" type="submit" disabled={isSending}>
            {isSending ? 'Sending...' : 'Send a message'}
            <i className={`bi ${isSending ? 'bi-arrow-repeat icon-spin' : 'bi-arrow-up-right'}`} aria-hidden="true" />
          </button>
          <p className="form-note">Your message will be sent directly to my email. I&apos;ll get back to you soon.</p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-group">
          <a className="footer-brand" href="#home">{profile.shortName}<span>.</span></a>
          <p>{profile.role}</p>
        </div>
        <SocialLinks className="footer-socials" />
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#home">Back to top <i className="bi bi-arrow-up" aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <NavigationBar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
