import Image from "next/image";
import styles from "./ClientLogos.module.css";

const LOGOS = [
  { src: "/assets/logo-homeinvest.png", w: 182, h: 78, alt: "Home Invest" },
  { src: "/assets/logo-roche.png", w: 150, h: 79, alt: "Roche" },
];

// Repeat the client marks to fill the strip, then duplicate the whole row for a seamless loop.
const ROW = Array.from({ length: 5 }, () => LOGOS).flat();

export default function ClientLogos() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>ZAUFALI NAM</h2>
      <div className={styles.marquee}>
        <ul className={styles.track} aria-label="Zaufali nam">
          {[...ROW, ...ROW].map((logo, i) => (
            <li key={i} className={styles.logo} aria-hidden={i >= ROW.length}>
              <Image src={logo.src} alt={i < ROW.length ? logo.alt : ""} width={logo.w} height={logo.h} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
