import Image from "next/image";
import styles from "./WhyThatWorks.module.css";

const PARAGRAPHS = [
  "W skrócie: ponieważ znamy się na rzeczy.",
  "Zajmujemy się kompleksową obsługą marek w social mediach, projektując strategie komunikacyjne dopasowane indywidualnie do potrzeb każdego biznesu.",
  "Prowadź atrakcyjną komunikację, buduj zaangażowaną społeczność i rozwijaj swój biznes w mediach społecznościowych. Z naszą pomocą osiągniesz te cele szybciej, niż myślisz!",
  "Zadbamy o Twoją markę na każdym etapie, od pierwszego audytu, przez tworzenie contentu, aż po finalne raporty ze wspólnie osiągniętych sukcesów.",
];

export default function WhyThatWorks() {
  return (
    <section className={styles.section} id="o-nas">
      <div className={styles.inner}>
        <div className={styles.figure}>
          <Image
            src="/assets/stadko.png"
            alt="Kolorowe stado lam — maskotki Social Lama"
            width={749}
            height={802}
          />
        </div>

        <div className={styles.content}>
          <h2 className={styles.heading}>
            <span className={styles.why}>WHY</span>
            <span className={styles.works}>THAT WORKS</span>
          </h2>

          <div className={styles.copy}>
            {PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <a href="#uslugi" className={styles.link}>
            POZNAJ NASZE DOŚWIADCZENIE
            <Image src="/assets/arrow-up-right.svg" alt="" width={32} height={32} />
          </a>
        </div>
      </div>
    </section>
  );
}
