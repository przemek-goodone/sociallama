import Image from "next/image";
import styles from "./HowItWorks.module.css";

const STEPS = [
  {
    icon: "/assets/step-1.png",
    text: "Określamy Twoje cele, potrzeby i możliwości podczas warsztatów strategicznych.",
  },
  {
    icon: "/assets/step-2.png",
    text: "Przygotowujemy indywidualną strategię i rozpoczynamy komunikację.",
  },
  {
    icon: "/assets/step-3.png",
    text: "Proaktywnie rekomendujemy nowe rozwiązania i możliwości.",
  },
  {
    icon: "/assets/step-4.png",
    text: "Analizujemy wyniki i wprowadzamy niezbędne zmiany.",
  },
  {
    icon: "/assets/step-5.png",
    text: "Raportujemy nasze działania.",
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <h2 className={styles.heading}>
            <span className={styles.how}>HOW</span>
            <span className={styles.works}>IT WORKS</span>
          </h2>
          <p className={styles.subhead}>
            JAK WYGLĄDA WSPÓŁPRACA
            <br />Z SOCIAL LAMĄ?
          </p>
        </header>

        <ol className={styles.timeline}>
          {STEPS.map((step, i) => (
            <li key={i} className={styles.step}>
              <div className={styles.node}>
                <Image src={step.icon} alt="" width={110} height={110} />
              </div>
              <p className={styles.stepText}>{step.text}</p>
              {i < STEPS.length - 1 && <span className={styles.connector} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
