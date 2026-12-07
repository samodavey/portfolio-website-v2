import CompassStar from "./components/compassstar";
import ProjectCard from "./Projectcard";
import Contact from "./Contact";
import { projects } from "./data/projects";
import styles from "./App.module.css";

import profile from "./assets/profile.png";
import CV from "./assets/CV.pdf"

export default function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="#top">
          <CompassStar size={22} color="var(--copper)" />
          Sam Davey
        </a>
        <nav aria-label="Main">
          <ul className={styles.nav}>
            <li><a href="#work">Work</a></li>
            <li><a target="_blank" href={CV}>CV</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.role}>Frontend software engineer</p>
            <h1 className={styles.headline}>
              Don&rsquo;t wait for the wind to change.
            </h1>
            <p className={styles.intro}>
              I am a dedicated, optimistic and ambitious individual who is pursuing his
              goal of becoming a well known developer recognised by a vast community.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#work">
                See my work
              </a>
              <a className={styles.secondary} href={CV} download>
                Download CV
              </a>
            </div>
          </div>

          <div className={styles.frame}>
            <div className={styles.frameInner}>
              <img className={styles.photo} src={profile} alt="Sam Davey" />
            </div>
          </div>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-heading">
          <header className={styles.workHeader}>
            <h2 id="work-heading" className={styles.workTitle}>
              <CompassStar size={20} color="var(--copper)" />
              Selected work
              <CompassStar size={20} color="var(--copper)" />
            </h2>
            <p className={styles.workSubtitle}>
              A hand of projects I&rsquo;ve built, and the technologies behind each one.
            </p>
          </header>

          <div className={styles.hand}>
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </section>
      </main>

      <Contact />

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Sam Davey</p>
      </footer>
    </div>
  );
}