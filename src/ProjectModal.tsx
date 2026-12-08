import { useEffect, useRef } from "react";
import type { Project } from "./data/projects";
import styles from "./ProjectModal.module.css";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="project-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <article className={styles.content}>
        <button
          className={styles.close}
          type="button"
          aria-label="Close project details"
          onClick={onClose}
        >
          &times;
        </button>

        <div className={styles.details}>
          <p className={styles.meta}>
            {project.company} &middot; {project.year}
          </p>
          <h2 id="project-dialog-title" className={styles.title}>
            {project.title}
          </h2>
          <p className={styles.summary}>{project.summary}</p>

          <ul className={styles.tags} aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className={styles.links}>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live site &#8599;
              </a>
            )}
            {project.codeUrl && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                Source code &#8599;
              </a>
            )}
          </div>
        </div>

        {project.image ? (
          <img
            className={styles.image}
            src={project.image}
            alt={project.imageAlt ?? `Screenshot of ${project.title}`}
          />
        ) : (
          <div className={styles.imagePlaceholder} aria-hidden="true">
            Screenshot
          </div>
        )}
      </article>
    </dialog>
  );
}
