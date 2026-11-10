import CompassStar from "./components/compassstar";
import ProjectCard from "./Projectcard";
import { projects } from "./data/projects";
import styles from "./App.module.css";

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
            <li><a href="/sam-davey-cv.pdf">CV</a></li>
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
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor. Ut enim ad minim veniam, quis nostrud
              exercitation.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#work">
                See my work
              </a>
              <a className={styles.secondary} href="/sam-davey-cv.pdf" download>
                Download CV
              </a>
            </div>
          </div>

          <div className={styles.frame}>
            <div className={styles.frameInner}>
              {/* Swap for next/image, e.g.
                  <Image src="/sam.jpg" alt="Sam Davey" fill sizes="420px" priority /> */}
              <span>Your photo here</span>
            </div>
          </div>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-heading">
          <h2 id="work-heading" className={styles.visuallyHidden}>
            Selected work
          </h2>
          <div className={styles.hand}>
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className={styles.footer}>
        <p>Lorem ipsum dolor sit amet. <a href="mailto:you@example.com">you@example.com</a></p>
      </footer>
    </div>
  );
}