import Image from "next/image";
import styles from "./KreacjeIntro.module.css";

const DESC =
  "Social Lama to agencja social media zajmująca się kompleksową obsługą komunikacji marki w mediach społecznościowych oraz prowadzeniem efektywnej reklamy na Facebooku, Instagramie i pozostałych mediach społecznościowych.";

const COLS = [
  { titleLines: ["OBSŁUGA", "GRAFICZNA"], image: "/assets/kreacje-graphic.png" },
  { titleLines: ["REALIZACJE", "WIDEO"], image: "/assets/kreacje-video.png" },
  { titleLines: [" ", "ANIMACJE"], image: "/assets/kreacje-animation.png" },
];

export default function KreacjeIntro() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {COLS.map((col, i) => (
          <div key={i} className={styles.col}>
            <div className={styles.figure}>
              <Image src={col.image} alt="" width={280} height={240} />
            </div>
            <h2 className={styles.heading}>
              {col.titleLines.map((line, j) => (
                <span key={j}>{line}</span>
              ))}
            </h2>
            <p className={styles.desc}>{DESC}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
