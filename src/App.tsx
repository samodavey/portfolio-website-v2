import { useState } from "react";
import CompassStar from "./components/compassstar";
import ProjectCard from "./Projectcard";
import ProjectModal from "./ProjectModal";
import Contact from "./Contact";
import { companies } from "./data/companies";
import { projects } from "./data/projects";
import type { Project } from "./data/projects";
import styles from "./App.module.css";

import profile from "./assets/profile.png";
import CV from "./assets/Sam Davey - CV.pdf"

import Lanyard from "./components/Lanyard/Lanyard";
import { contact } from "./data/contact";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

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
              Hello!
              <br />
              I'm Sam Davey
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

          <Lanyard
            photo={profile}
            alt="Sam Davey"
            name="Sam Davey"
            role="Frontend Software Engineer"
            email={contact.email}
          />
        </section>

        <section className={styles.companies} aria-labelledby="companies-heading">
          <h2 id="companies-heading" className={styles.companiesTitle}>
            Companies I&rsquo;ve worked with
          </h2>
          <div className={styles.logoViewport}>
            <div className={styles.logoTrack}>
              {[false, true].map((isDuplicate) => (
                <ul
                  className={styles.logoList}
                  key={String(isDuplicate)}
                  aria-hidden={isDuplicate || undefined}
                >
                  {companies.map((company) => (
                    <li key={company.name}>
                      <a
                        className={styles.companyLogoLink}
                        href={company.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isDuplicate ? -1 : undefined}
                      >
                        <img
                          className={styles.logoImage}
                          src={company.imageUrl}
                          alt={company.name}
                          style={{ backgroundColor: company.logoBackground }}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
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

          <div
            className={styles.hand}
            role="region"
            aria-label="Project cards; swipe or scroll horizontally to browse"
          >
            {projects.map((p) => (
              <ProjectCard
                key={p.title}
                project={p}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
          <p className={styles.carouselHint}>Swipe or scroll to browse projects</p>
        </section>
      </main>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <Contact />

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Sam Davey</p>
      </footer>
    </div>
  );
}