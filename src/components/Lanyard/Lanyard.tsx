import { useEffect, useState } from "react";
import CompassStar from "../compassstar";
import qrCode from "../../assets/qr-code.svg";
import styles from "./Lanyard.module.css";

type Props = {
  photo: string;
  alt: string;
  name: string;
  role: string;
  email: string;
  backText?: string;
};

export default function Lanyard({
  photo,
  alt,
  name,
  role,
  email,
  backText = "Feel free to reach out!",
}: Props) {
  const [flipped, setFlipped] = useState(false);
  const [auto, setAuto] = useState(true);

  // Gently flips on its own until the visitor clicks, and never for reduced motion.
  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setFlipped((f) => !f), 7000);
    return () => window.clearInterval(id);
  }, [auto]);

  const handleClick = () => {
    setAuto(false);
    setFlipped((f) => !f);
  };

  return (
    <div className={styles.slot}>
      <div className={styles.rig}>
        <div className={styles.rope} aria-hidden="true" />
        <div className={styles.clip} aria-hidden="true" />

        <div className={styles.hang}>
          <button
            type="button"
            className={styles.badge}
            onClick={handleClick}
            aria-pressed={flipped}
            aria-label={`Crew ID badge for ${name}, ${role}. Press to flip.`}
          >
            <div className={`${styles.flip} ${flipped ? styles.flipped : ""}`}>
              {/* Front */}
              <div className={`${styles.face} ${styles.front}`}>
                <div className={styles.frontInner}>
                  <span className={styles.slotHole} aria-hidden="true" />
                  <img className={styles.photo} src={photo} alt={alt} />
                  <span className={styles.name}>{name}</span>
                  <span className={styles.role}>{role}</span>
                  <span className={styles.crew} aria-hidden="true">
                    <CompassStar size={12} color="var(--copper)" />
                  </span>
                </div>
              </div>

              {/* Back */}
              <div className={`${styles.face} ${styles.back}`}>
                <div className={styles.backInner}>
                  <img className={styles.qrCode} src={qrCode} alt="QR code" />
                  <span className={styles.backTitle}>{backText}</span>
                  <span className={styles.email}>{email}</span>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}