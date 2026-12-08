import type { Project } from "./data/projects";
import CompassStar from "./components/compassstar";
import styles from "./Projectcard.module.css";

export default function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const { rank, title, company, year, image, imageAlt } = project;

  return (
    <article
      className={styles.card}
      role="button"
      tabIndex={0}
      aria-label={`View ${title} project details`}
      aria-haspopup="dialog"
      onClick={() => onSelect(project)}
      onKeyDown={(event) => {
        if (
          !event.repeat &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault();
          onSelect(project);
        }
      }}
    >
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
        <span className={styles.viewHint}>Select project &#8599;</span>
      </div>
    </article>
  );
}