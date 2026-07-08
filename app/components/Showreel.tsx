import Image from "next/image";
import styles from "./Showreel.module.css";

const CARDS = [
  "/assets/stock-reel1.jpg",
  "/assets/stock-reel2.jpg",
  "/assets/stock-reel3.jpg",
];

export default function Showreel() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>WIDEO SHOWREEL</h2>
        <ul className={styles.grid}>
          {CARDS.map((src, i) => (
            <li key={i} className={styles.card}>
              <Image src={src} alt="" width={760} height={520} />
              <span className={styles.play} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
