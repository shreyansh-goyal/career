import { useEffect } from 'react';
import {
  person, projects, moreProjects, articles, experience, education, certifications, skills,
} from './data.js';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a className="mark" href="#top" aria-label="Shreyansh Goyal, back to top">SG</a>
        <nav aria-label="Sections">
          <a href="#projects">Projects</a>
          <a href="#writing">Writing</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a className="nav-cta" href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-light" aria-hidden="true" />
      <div className="wrap">
        <p className="hello">Hi, I’m</p>
        <h1 className="hero-name">
          <span>Shreyansh</span>
          <span>Goyal</span>
        </h1>
        <div className="hero-foot">
          <p className="hero-role" data-loc={person.location}>{person.role}</p>
          <p className="hero-intro">{person.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-fill" href="#projects">See my work</a>
            <a className="btn" href={person.links.github}>GitHub</a>
            <a className="btn" href={person.links.linkedin}>LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Shot({ project }) {
  if (project.video) {
    return (
      <video
        className="shot-img"
        src={project.video}
        poster={project.image || undefined}
        autoPlay
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label={`${project.name} product video`}
      />
    );
  }
  if (project.image) {
    return <img className="shot-img" src={project.image} alt={`Screenshot of ${project.name}`} loading="lazy" />;
  }
  return (
    <div className="shot-empty" role="img" aria-label={`${project.name} screenshot coming soon`}>
      <span className="shot-word">{project.name}</span>
      <span className="shot-note">Screenshot coming soon</span>
    </div>
  );
}

function Project({ project, index }) {
  return (
    <article className={`project reveal ${index % 2 ? 'flip' : ''}`} id={project.slug}>
      <div className="shot"><Shot project={project} /></div>
      <div className="project-body">
        <h3>{project.name}</h3>
        <p className="tagline">{project.tagline}</p>
        <h4>Why it’s special</h4>
        <p>{project.why}</p>
        <h4>What I did</h4>
        <ul className="did">
          {project.did.map((d) => <li key={d}>{d}</li>)}
        </ul>
        <ul className="chips" aria-label="Tech stack">
          {project.stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <div className="project-links">
          {project.demo && <a className="btn btn-fill" href={project.demo}>View live project</a>}
          <a className="btn" href={project.code}>View code on GitHub</a>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Projects</h2>
          <p>Five things I’ve built, what makes each one interesting, and exactly what I did.</p>
        </div>
        {projects.map((p, i) => <Project key={p.slug} project={p} index={i} />)}
        <div className="more reveal">
          <h3>Also on GitHub</h3>
          <div className="more-grid">
            {moreProjects.map((m) => (
              <a className="more-card" key={m.name} href={m.code}>
                <strong>{m.name}</strong>
                <span>{m.text}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section className="section section-alt" id="writing">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Writing</h2>
          <p>I write about how the browser and front-end tooling really work. All articles are on <a href={person.links.medium}>Medium</a>.</p>
        </div>
        <div className="articles">
          {articles.map((a) => (
            <article className="article reveal" key={a.url}>
              <time dateTime={a.iso}>{a.date}</time>
              <h3><a href={a.url}>{a.title}</a></h3>
              <p>{a.about}</p>
              <a className="read" href={a.url} aria-label={`Read ${a.title} on Medium`}>Read on Medium</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Experience</h2>
          <p>Five years across consulting, product companies and startups.</p>
        </div>
        <ol className="timeline">
          {experience.map((job) => (
            <li className="job reveal" key={job.company}>
              <div className="job-meta">
                <span className="job-when">{job.when}</span>
                <span className="job-where">{job.where}</span>
              </div>
              <div className="job-body">
                <h3>{job.role}, <span className="co">{job.company}</span></h3>
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                {job.stack.length > 0 && (
                  <ul className="chips small" aria-label="Tools">{job.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section className="section section-alt" id="education">
      <div className="wrap bg-grid">
        <div className="reveal">
          <h2>Education</h2>
          <ol className="edu">
            {education.map((e) => (
              <li key={e.school}>
                <span className="job-when">{e.when}</span>
                <h3>{e.school}</h3>
                <p className="edu-what">{e.what}</p>
                {e.note && <p className="edu-note">{e.note}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div className="reveal">
          <h2>Certifications</h2>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.name}>
                <strong>{c.name}</strong>
                <span>{c.by}{c.when ? `, ${c.when}` : ''}</span>
              </li>
            ))}
          </ul>
          <h2 className="skills-title">Skills</h2>
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap reveal">
        <h2>Let’s build something good.</h2>
        <p>I’m open to full stack and AI engineering roles, in India or remote.</p>
        <a className="contact-mail" href={`mailto:${person.email}`}>{person.email}</a>
        <div className="hero-actions">
          <a className="btn" href={person.links.linkedin}>LinkedIn</a>
          <a className="btn" href={person.links.github}>GitHub</a>
          <a className="btn" href={person.links.medium}>Medium</a>
        </div>
      </div>
      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} Shreyansh Goyal</span>
        <span>A plain-text summary for AI tools: <a href="llms.txt">llms.txt</a></span>
      </footer>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Writing />
        <Experience />
        <Background />
        <Contact />
      </main>
    </>
  );
}
