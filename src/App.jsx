
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles,
  ExternalLink, Download, Play, ChevronRight, MapPin, GraduationCap, BriefcaseBusiness,
  BrainCircuit, Globe, Star, GitFork, CalendarDays, Eye
} from "lucide-react";

import {
  personal, roles, skillGroups, projects, experience, education, achievements
} from "./data/portfolio";

import { getRepositories } from "./services/github";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: .55 } }
};

const reveal = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: .12 },
  variants: fade
};

const navItems = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Achievements"
];

function SectionTitle({ eyebrow, title, text }) {
  return (
    <motion.div className="section-title" {...reveal}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => {
      const current = ["Home", ...navItems].reverse().find(id => {
        const el = document.getElementById(id.toLowerCase());
        return el && el.getBoundingClientRect().top <= 130;
      });

      if (current) setActive(current);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", ...navItems];

  return (
    <header className="navbar">
      <a className="brand" href="#home">
        <span className="brand-mark"><span></span></span>
        <span></span>
      </a>

      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(item => (
          <a
            key={item}
            className={active === item ? "active" : ""}
            href={`#${item.toLowerCase()}`}
            onClick={() => setOpen(false)}
          >
            {item}
          </a>
        ))}

        <a className="nav-resume" href={personal.resume} download>
          <Download size={15}/> Resume
        </a>
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X/> : <Menu/>}
      </button>
    </header>
  );
}

function Hero() {
  const [role, setRole] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setRole(v => (v + 1) % roles.length),
      2400
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="hero section-wrap">
      <div className="hero-grid"/>

      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, x: -28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: .7 }}
      >
        <span className="eyebrow">HELLO WORLD! I'M</span>

        <h1>
          {personal.name.split(" ").slice(0, 2).join(" ")}
          <br/>
          <span>{personal.name.split(" ").slice(2).join(" ")}</span>
        </h1>

        <div className="role-line">
          <span className="role-prefix">I'M A</span>

          <AnimatePresence mode="wait">
            <motion.span
              key={role}
              className="role-text"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: .25 }}
            >
              {roles[role]}
            </motion.span>
          </AnimatePresence>

          <span className="cursor">_</span>
        </div>

        <h2 className="hero-tagline">{personal.headline}</h2>
        <p className="hero-description">{personal.intro}</p>

        <div className="hero-actions">
          <a className="button primary" href="#projects">
            Explore My Work <ArrowUpRight size={17}/>
          </a>

          <a className="button secondary" href={personal.resume} download>
            <Download size={16}/> Download Resume
          </a>
        </div>

        <div className="social-row">
          <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github/>
          </a>

          <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin/>
          </a>

          <a href={`mailto:${personal.email}`} aria-label="Email">
            <Mail/>
          </a>

          <span className="social-note">LET'S CONNECT</span>
        </div>
      </motion.div>

      <motion.div
        className="hero-art"
        initial={{ opacity: 0, scale: .9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: .8, delay: .15 }}
      >
        <div className="orb orb-one"/>
        <div className="orb orb-two"/>

        <div className="code-window">
          <div className="window-bar">
            <span/><span/><span/>
            <small>sayali@portfolio:~</small>
          </div>

          <div className="code-content">
            <div className="code-line"><i>01</i><b>const</b> developer = {'{'}</div>
            <div className="code-line indent"><i>02</i>name: <em>"Sayali"</em>,</div>
            <div className="code-line indent"><i>03</i>passion: <em>"Building"</em>,</div>
            <div className="code-line indent"><i>04</i>stack: [<em>"React"</em>,</div>
            <div className="code-line indent"><i>05</i><em>"Flutter"</em>, <em>"Node.js"</em>],</div>
            <div className="code-line"><i>06</i>{'}'};</div>
            <div className="code-line spacer"><i>07</i></div>
            <div className="code-line"><i>08</i><b>while</b> (learning) {'{'}</div>
            <div className="code-line indent"><i>09</i>buildSomethingGreat();</div>
            <div className="code-line"><i>10</i>{'}'}</div>
          </div>

          <div className="terminal-bottom">
            <span className="terminal-dot"/> SYSTEM READY <span>●</span>
          </div>
        </div>

        <div className="float-chip chip-react"><Code2 size={17}/> React.js</div>
        <div className="float-chip chip-flutter"><span>◈</span> Flutter</div>
        <div className="float-chip chip-ai"><Sparkles size={16}/> Always learning</div>
        <div className="hero-orbit-label">CREATIVE MIND · BUILDER · PROBLEM SOLVER</div>
      </motion.div>

      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span><ArrowDown size={15}/>
      </a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-wrap section">
      <SectionTitle
        eyebrow="01 / ABOUT ME"
        title="A little about me"
        text="Curious by nature. Developer by choice. Always building what's next."
      />

      <div className="about-grid">
        <motion.div className="profile-card" {...reveal}>
          <div className="profile-frame">
            {personal.photo ? (
              <img src={personal.photo} alt="Sayali profile"/>
            ) : (
              <div className="avatar-placeholder">
                <span>SK</span>
                <small>YOUR PHOTO HERE</small>
              </div>
            )}
            <div className="profile-corner">
              <span>01</span> / PROFILE
            </div>
          </div>

          <div className="profile-caption">
            <span className="green-dot"/> OPEN TO LEARN · BUILD · COLLABORATE
          </div>
        </motion.div>

        <motion.div className="about-content" {...reveal}>
          <span className="mini-label">WHO I AM</span>

          <h3>
            Building with curiosity,<br/>
            <span>creating with purpose.</span>
          </h3>

          <p>
            {personal.intro} I enjoy working across the stack, from crafting
            intuitive interfaces to connecting APIs and databases. I value
            continuous learning, teamwork, and turning ideas into practical products.
          </p>

          <div className="info-grid">
            <Info icon={<GraduationCap/>} label="EDUCATION" value="Computer Science Engineering"/>
            <Info icon={<Code2/>} label="FOCUS" value="Full-Stack & Mobile Development"/>
            <Info icon={<BrainCircuit/>} label="INTEREST" value="AI, GenAI & Emerging Tech"/>
            <Info icon={<Globe/>} label="GOAL" value="Build impactful products"/>
          </div>

          <div className="exploring">
            <span className="mini-label">CURRENTLY EXPLORING</span>
            <div className="tag-list">
              <span>Generative AI</span>
              <span>RAG</span>
              <span>LLM</span>
              <span>MERN</span>
              <span>System Design</span>
              <span>Cloud</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Info({icon, label, value}) {
  return (
    <div className="info-card">
      <span className="info-icon">{icon}</span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-wrap section">
      <SectionTitle
        eyebrow="02 / TECH STACK"
        title="My technical arsenal"
        text="Tools and technologies I use to turn ideas into working products."
      />

      <div className="skills-grid">
        {skillGroups.map((group, i) => (
          <motion.div
            className="skill-card"
            key={group.title}
            {...reveal}
            transition={{delay: i * .06}}
          >
            <div className="skill-head">
              <span className="skill-icon">{group.icon}</span>
              <h3>{group.title}</h3>
              <span className="skill-count">0{i+1}</span>
            </div>

            <div className="skill-tags">
              {group.items.map(item => <span key={item}>{item}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All Projects");
  const [selected, setSelected] = useState(null);

  const filters = [
    "All Projects",
    "Web Development",
    "Mobile Applications",
    "AI / ML"
  ];

  const visible = projects.filter(
    p => filter === "All Projects" || p.category === filter
  );

  return (
    <section id="projects" className="section-wrap section">
      <SectionTitle
        eyebrow="03 / SELECTED WORK"
        title="Things I've built"
        text="A few demo concepts to show how your real projects, media, and repository links will appear."
      />

      <div className="project-toolbar">
        <div className="filter-tabs">
          {filters.map(f => (
            <button
              key={f}
              className={filter === f ? "selected" : ""}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
       
      </div>

      <div className="projects-grid">
        {visible.map((project, i) => (
          <motion.article
            className="project-card"
            key={project.id}
            {...reveal}
            transition={{delay: i * .07}}
          >
            <div className="project-image">
              <img src={project.image} alt={`${project.title} demo placeholder`}/>
              <span className="project-number">{project.number}</span>
             
              <button
                className="view-project"
                onClick={() => setSelected(project)}
                aria-label={`View ${project.title}`}
              >
                <ArrowUpRight/>
              </button>
            </div>

            <div className="project-body">
              <div className="project-category">{project.category}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-stack">
                {project.stack.map(s => <span key={s}>{s}</span>)}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={e => project.github === "#" && e.preventDefault()}
                >
                  <Github size={15}/> GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={e => project.demo === "#" && e.preventDefault()}
                >
                
                </a>

                <button onClick={() => setSelected(project)}>
                  View details <ChevronRight size={15}/>
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectModal({project, onClose}) {
  useEffect(() => {
    const fn = e => e.key === "Escape" && onClose();

    window.addEventListener("keydown", fn);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", fn);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      onMouseDown={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        className="project-modal"
        initial={{y: 30, opacity: 0, scale: .98}}
        animate={{y: 0, opacity: 1, scale: 1}}
        exit={{y: 20, opacity: 0}}
        transition={{duration: .25}}
      >
        <button className="modal-close" onClick={onClose}>
          <X/>
        </button>

        <div className="modal-kicker">
          PROJECT / {project.number} · DEMO PLACEHOLDER
        </div>

        <h2>{project.title}</h2>
        <p>{project.overview}</p>
        <img className="modal-main-image" src={project.image} alt="Demo project preview"/>

        <div className="modal-columns">
          <div>
            <h3>Problem</h3>
            <p>{project.problem}</p>
          </div>
          <div>
            <h3>Solution</h3>
            <p>{project.solution}</p>
          </div>
        </div>

        <h3>Key features</h3>
        <ul className="feature-list">
          {project.features.map(f => <li key={f}>{f}</li>)}
        </ul>

        <h3>Technology stack</h3>
        <div className="tag-list">
          {project.stack.map(s => <span key={s}>{s}</span>)}
        </div>

        

        <div className="gallery">
          {project.screenshots.map((src, i) => (
            <img key={i} src={src} alt={`Screenshot placeholder ${i+1}`}/>
          ))}
        </div>

        <div className="media-placeholder">
          <Play/>
          <span>Demo GIF / video placeholder</span>
          <small>Add your .gif or .mp4 path in src/data/portfolio.js</small>
        </div>

        <div className="modal-actions">
          <a
            className="button secondary"
            href={project.github}
            onClick={e => project.github === "#" && e.preventDefault()}
          >
            <Github size={16}/> Repository
          </a>

          <a
            className="button primary"
            href={project.demo}
            onClick={e => project.demo === "#" && e.preventDefault()}
          >
            <ExternalLink size={16}/> Live demo
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-wrap section">
      <SectionTitle
        eyebrow="04 / EXPERIENCE"
        title="My professional journey"
        text="Learning through real-world work, collaboration, and shipping features."
      />

      <div className="timeline">
        {experience.map((item, i) => (
          <motion.div
            className="timeline-item"
            key={i}
            {...reveal}
          >
            <div className="timeline-marker">
              <BriefcaseBusiness size={17}/>
            </div>

            <div className="timeline-card">
              <div className="timeline-top">
                <span className="mini-label">INTERNSHIP / EXPERIENCE</span>
                <span className="date">
                  <CalendarDays size={14}/>{item.date}
                </span>
              </div>

              <h3>{item.role}</h3>

              <h4>
                {item.company}
                {item.placeholder && (
                  <span className="placeholder-label">PLACEHOLDER</span>
                )}
              </h4>

              <p>{item.description}</p>

              <div className="tag-list">
                {item.stack.map(s => <span key={s}>{s}</span>)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section-wrap section compact-section">
      <SectionTitle
        eyebrow="05 / EDUCATION"
        title="Learning never stops"
        text="The foundation behind my curiosity and technical journey."
      />

      <div className="education-grid">
        {education.map((e, i) => (
          <motion.div
            className="education-card"
            key={e.degree}
            {...reveal}
          >
            <span className="edu-icon"><GraduationCap/></span>
            <span className="mini-label"> </span>
            <h3>{e.degree}</h3>
            <strong>{e.college}</strong>
            <span className="date">{e.date}</span>
            <p>{e.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


function Achievements() {
  return (
    <section
      id="achievements"
      className="section-wrap section compact-section"
    >
      <SectionTitle
        eyebrow="06 / RECOGNITION"
        title="Achievements & recognition"
        text="Milestones, certifications, and experiences that keep me moving forward."
      />

      <div className="achievement-grid">
        {achievements.map((a, i) => (
          <motion.div
            className="achievement-card"
            key={a.title}
            {...reveal}
          >
            <div className="achievement-icon">
              <Star />
            </div>

            <span className="mini-label">{a.tag}</span>

            <h3>{a.title}</h3>

            <p>{a.detail}</p>

            {a.certificate && (
              <a
                className="certificate-link"
                href={a.certificate}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Eye size={16} />
                View Certificate
                <ArrowUpRight size={15} />
              </a>
            )}

            <span className="achievement-index">
              {String(i + 1).padStart(2, "0")}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


function GithubSection() {
  const [data, setData] = useState({repos: [], message: ""});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getRepositories()
      .then(setData)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section-wrap section github-section">
      <div className="github-heading">
        <div>
          <span className="eyebrow">07 / OPEN SOURCE</span>
          <h2>Code. Commit. Repeat.</h2>
          <p>A peek into my GitHub activity and experiments.</p>
        </div>

        <a
          className="button secondary"
          href={personal.github}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={17}/> Explore my GitHub <ArrowUpRight size={16}/>
        </a>
      </div>

      <div className="github-panel">
        <div className="github-profile">
          <div className="github-avatar"><Github size={30}/></div>

          <div>
            <span className="mini-label">GITHUB PROFILE</span>
            <h3>{personal.githubUsername}</h3>
            <p>Public repositories and coding experiments</p>
          </div>

          <a href={personal.github} target="_blank" rel="noreferrer" aria-label="Open GitHub">
            <ArrowUpRight/>
          </a>
        </div>

        <div className="repo-grid">
          {loading ? (
            <p className="muted">Loading repositories…</p>
          ) : error ? (
            <p className="error-text">{error}</p>
          ) : data.repos.length ? (
            data.repos.map(repo => (
              <a
                className="repo-card"
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
              >
                <div>
                  <Code2 size={16}/>
                  <span>{repo.name}</span>
                  <ExternalLink size={14}/>
                </div>

                <p>{repo.description || "No description added yet."}</p>

                <small>
                  {repo.language || "Code"}
                  <span>
                    <Star size={12}/>{repo.stargazers_count}
                    <GitFork size={12}/>{repo.forks_count}
                  </span>
                </small>
              </a>
            ))
          ) : (
            <div className="repo-empty">
              <Code2/>
              <strong>Connect your GitHub profile</strong>
              <p>
                {data.message ||
                  "Add your username in src/data/portfolio.js to show your real public repositories here."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Resume() {
  const [missing, setMissing] = useState(false);

  return (
    <section className="section-wrap resume-section">
      <div className="resume-glow"/>

      <div>
        <span className="eyebrow">A QUICK INTRODUCTION</span>
        <h2>
          Want to know more about<br/>
          <span>my journey?</span>
        </h2>
        <p>Explore my experience, technical expertise, and projects in detail.</p>
      </div>

      <div className="resume-actions">
        <a
          className="button primary"
          href={personal.resume}
          download
          onClick={() => setMissing(true)}
        >
          <Download size={17}/> Download Resume
        </a>

        <a
          className="button secondary"
          href={personal.resume}
          target="_blank"
          rel="noreferrer"
          onClick={() => setMissing(true)}
        >
          <Eye size={17}/> Preview PDF
        </a>

        {missing && (
          <small className="resume-hint">
            If the PDF is missing, add it to public/resume/ using the configured filename.
          </small>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a className="brand" href="#home">
        <span className="brand-mark">SK<span>.</span></span>
        <span>Sayali Kshirsagar</span>
      </a>

      <p>Designed with curiosity. Built with code.</p>

      <div className="footer-right">
        <span>© {new Date().getFullYear()} Sayali Kshirsagar</span>
        <a href="#home" aria-label="Back to top">
          <ArrowUpRight/>
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar/>

      <main>
        <Hero/>
        <About/>
        <Skills/>
        <Projects/>
        <Experience/>
        <Education/>
        <Achievements/>
        <GithubSection/>
        <Resume/>
      </main>

      <Footer/>
    </>
  );
}
