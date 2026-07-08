import Image from "next/image";
import styles from "./Industries.module.css";

type Card = { label: string; size: "tall" | "short" };

const LEFT: Card[] = [
  { label: "Nieruchomości\n& Budownictwo", size: "tall" },
  { label: "Moda", size: "short" },
  { label: "Zdrowie", size: "short" },
];

const RIGHT: Card[] = [
  { label: "Edukacja", size: "short" },
  { label: "Usługi\nbiznesowe", size: "short" },
  { label: "Retail\n& E-commerce", size: "tall" },
];

function Tile({ card }: { card: Card }) {
  return (
    <article className={`${styles.card} ${styles[card.size]}`}>
      <Image src="/assets/blog.png" alt="" fill sizes="(max-width: 768px) 100vw, 40vw" />
      <span className={styles.overlay} aria-hidden="true" />
      <h3 className={styles.label}>
        {card.label.split("\n").map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </h3>
    </article>
  );
}

export default function Industries() {
  return (
    <section className={styles.section} id="branze">
      <div className={styles.grid}>
        <div className={styles.col}>
          {LEFT.map((c) => (
            <Tile key={c.label} card={c} />
          ))}
        </div>
        <div className={styles.col}>
          {RIGHT.map((c) => (
            <Tile key={c.label} card={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
