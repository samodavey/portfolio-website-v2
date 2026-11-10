import type { CSSProperties } from "react";
import type { Project } from "./data/projects";
import CompassStar from "./components/compassstar";
import styles from "./ProjectCard.module.css";

function Index({ rank, flipped }: { rank: string; flipped?: boolean }) {
  return (
    <div
      className={`${styles.index} ${flipped ? styles.flipped : ""}`}
      aria-hidden="true"
    >
      <span>{rank}</span>
      <CompassStar size={14} color="var(--copper)" />
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const style = { "--tilt": `${project.tilt}deg` } as CSSProperties;

  return (
    <a className={styles.card} href={project.href} style={style}>
      <div className={styles.inner}>
        <Index rank={project.rank} />
        <div className={styles.center}>
          <CompassStar size={56} color="var(--gold)" />
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.summary}>{project.summary}</p>
        </div>
        <Index rank={project.rank} flipped />
      </div>
    </a>
  );
}