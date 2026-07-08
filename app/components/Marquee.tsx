import styles from "./Marquee.module.css";

// One repeating unit = heavy "THAT WORKS" + light "WITH SOCIAL LAMA".
// Duplicated enough times that translateX(-50%) loops seamlessly.
const UNITS = Array.from({ length: 10 });

export default function Marquee({
  variant = "orange",
}: {
  variant?: "orange" | "plum";
}) {
  return (
    <div
      className={`${styles.section} ${variant === "plum" ? styles.plum : ""}`}
      aria-hidden="true"
    >
      <div className={styles.clip}>
        <div className={styles.band}>
          <div className={styles.track}>
            {UNITS.map((_, i) => (
              <span key={i} className={styles.unit}>
                <span className={styles.bold}>THAT WORKS</span>
                <span className={styles.light}>WITH SOCIAL LAMA</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
