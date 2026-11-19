import { contact } from "./data/contact";
import CompassStar from "./components/compassstar";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-heading"
    >
      <div className={styles.card}>
        <div className={styles.inner}>
          <span className={`${styles.corner} ${styles.topLeft}`} aria-hidden="true">
            <CompassStar size={20} color="var(--copper)" />
          </span>
          <span className={`${styles.corner} ${styles.bottomRight}`} aria-hidden="true">
            <CompassStar size={20} color="var(--copper)" />
          </span>

          <CompassStar size={44} color="var(--gold)" />
          <h2 id="contact-heading" className={styles.heading}>
            {contact.heading}
          </h2>
          <p className={styles.intro}>{contact.intro}</p>

          <a className={styles.primary} href={`mailto:${contact.email}`}>
            Email me
          </a>

          <dl className={styles.details}>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            {contact.links.map((link) => (
              <div key={link.label}>
                <dt>{link.label}</dt>
                <dd>
                  <a
                    href={link.href}
                    {...(link.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    {...(link.download && { download: true })}
                  >
                    {link.text}
                    {link.external && <span className={styles.sr}> (opens in a new tab)</span>}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt>Based in</dt>
              <dd>{contact.location}</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>{contact.availability}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}