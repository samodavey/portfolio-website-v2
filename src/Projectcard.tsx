import type { Project } from "./data/projects";
import CompassStar from "./components/compassstar";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  const { rank, title, company, year, summary, tags, image, imageAlt } =
    project;

  return (
    <article className={styles.card}>
      <div className={styles.inner}>
        <header className={styles.top}>
          <div className={styles.index} aria-hidden="true">
            <span>{rank}</span>
            <CompassStar size={14} color="var(--copper)" />
          </div>
          <p className={styles.meta}>
            {company} &middot; {year}
          </p>
        </header>

        {image ? (
          <img
            className={styles.shot}
            src={image}
            alt={imageAlt ?? `Screenshot of ${title}`}
            loading="lazy"
          />
        ) : (
          <div className={styles.shot} aria-hidden="true">
            Screenshot
          </div>
        )}

        <h3 className={styles.title}>{title}</h3>
        <p className={styles.summary}>{summary}</p>

        <ul className={styles.tags} aria-label="Technologies used">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {(project.liveUrl || project.codeUrl) && (
          <div className={styles.links}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} live site (opens in a new tab)`}
              >
                Live site &#8599;
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} source code (opens in a new tab)`}
              >
                Source code &#8599;
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}