import profilePhoto from './assets/profile.jpg'
import finesseScreenshot from './assets/finesse-collection.png'

const projects = [
  {
    number: '01',
    title: 'Finesse Collection',
    category: 'Web application',
    description:
      'Elegant, high-quality jewelry designed to bring timeless beauty and sophistication to every occasion.',
    theme: 'programming',
  },
  {
    number: '02',
    title: 'Player Activity Dashboard',
    category: 'Data visualization',
    description:
      'An at-a-glance dashboard for exploring player activity and game statistics.',
    theme: 'dashboard',
  },
]

const skills = ['Backend development', 'Web development', 'Frontend development']

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.15a10.6 10。6 0 0 1 5。55 0c2。１２－１。４５ ３。０５－１。１５ ３。０５－１。１５。６１ １。５３。２３ ２。６７。１１ ２。９５。７２。７８ １。１５ １。７８ １。１５ ３。０１ ０ ４。２９－２。６１ ５。２３－５。１ ５。５１。４。３５。７６ １。０２。７６ ２。０６v３。０８c０ 。３。２ 。６５。７７ 。５４A１１。１ １１。１ ０ ０ ０ １２ 。９Z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.34 18h-2.66v-4.18c0-1-.02-2.29-1.4-2.29-1.4 0-1.62 1.1-1.62 2.22V18H10V9.4h2.56v1.18h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.22 1.78 3.22 4.1Z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 5.5h17v13h-17zM4 6l8 6 8-6" />
    </svg>
  )
}

function ProjectPreview({ theme }: { theme: string }) {
  if (theme === 'programming') {
    return (
      <a
        className="project-preview-link"
        href="https://finessefinalproject-adv101.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit the Finesse Collection website (opens in a new tab)"
      >
        <img
          className="project-screenshot"
          src={finesseScreenshot}
          alt="Screenshot of the Finesse Collection jewelry storefront."
        />
      </a>
    )
  }

  return (
    <div className="preview-window dashboard-window" aria-hidden="true">
      <div className="dashboard-heading">
        <span className="dashboard-title">Player Activity Dashboard</span>
        <span className="dashboard-date">Last 30 days⌄</span>
      </div>
      <div className="stat-grid">
        <div><i>PLAYERS</i><b>1,097</b></div>
        <div><i>SESSIONS</i><b>1,064</b></div>
        <div><i>AVG. PLAYTIME</i><b>01:11</b></div>
        <div><i>RETENTION</i><b>18%</b></div>
      </div>
      <div className="chart-card">
        <span className="chart-label">Online players over time</span>
        <div className="chart-area">
          <svg viewBox="0 0 360 92" preserveAspectRatio="none">
            <path className="chart-fill" d="M0 64 C22 53 24 44 43 49 S68 58 87 38 S116 49 136 32 S157 45 178 31 S200 44 222 27 S245 42 264 25 S286 39 305 21 S330 34 344 19 S354 23 360 23 V92 H0Z" />
            <path className="chart-line" d="M0 64 C22 53 24 44 43 49 S68 58 87 38 S116 49 136 32 S157 45 178 31 S200 44 222 27 S245 42 264 25 S286 39 305 21 S330 34 344 19 S354 23 360 23" />
          </svg>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Danilo Eslawan, home">
          <span className="wordmark-mark">JM.</span>
          <span>Jay Marc Torrefranca</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a className="nav-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <img
            className="profile-avatar"
            src={profilePhoto}
            alt="Portrait of Jay Marc Torrefranca"
          />
          <span className="hero-kicker"><span className="status-dot" /> Curious mind, creative builder</span>
          <h1>Jay Marc Torrefranca<span className="heading-period">.</span></h1>
          <p className="hero-subtitle">3nd Year <span>·</span> BS Information Technology <span>·</span> Holy Cross Of Davao College</p>
          <div className="social-links" aria-label="Social links">
            <a href="https://github.com/jayieee05" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href="https://www.linkedin.com/in/jay-marc-torrefranca/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href="mailto:jaymarctorrefranca@gmail.com" aria-label="Email"><MailIcon /></a>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A little introduction</p>
              <h2>About me<span className="heading-period">.</span></h2>
            </div>
            <span className="section-index">01 — 03</span>
          </div>
          <div className="about-content">
            <p className="about-lead">
              I&apos;m a Information Technology student who loves turning ideas into
              useful, thoughtful digital experiences.
            </p>
            <div className="about-details">
              <p>
                I&apos;m Jay Marc, a Information Technology student at Holy Cross Of Davao College. I focus on backend development and frontend development, with an interest in web development.
              </p>
              <p>
                I enjoy learning new technologies and building projects that
                help me grow as a developer. Outside of tech, I like playing
                basketball, singing, playing guitar and playing video games. I&apos;m always
                open to new challenges and opportunities to collaborate.
              </p>
              <div className="skills-list" aria-label="Areas of interest">
                {skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="work-section section-wrap" id="projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A few things I&apos;ve been building</p>
              <h2>Selected projects<span className="heading-period">.</span></h2>
            </div>
            <p className="section-aside">Learning by making, one project at a time.</p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.theme}`} key={project.number}>
                <div className="project-visual">
                  <ProjectPreview theme={project.theme} />
                  <span className="visual-index">{project.number} / 02</span>
                </div>
                <div className="project-info">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-number">{project.number}</span>
                </div>
                <p className="project-description">{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-copy">
            <p className="eyebrow"><span className="status-dot" /> Open to opportunities</p>
            <h2>Let&apos;s build<br /><span>something great.</span></h2>
            <p>Have an idea, opportunity, or just want to talk tech? I&apos;d love to hear from you.</p>
          </div>
          <div className="contact-links">
            <a href="mailto:" className="contact-button">Say hello <span aria-hidden="true">↗</span></a>
            <span>Based in Mindanao, Philippines</span>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <span>© {new Date().getFullYear()} Jay Marc Torrefranca</span>
        <span>Designed with curiosity <b>✳</b></span>
        <a className="back-top" href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
