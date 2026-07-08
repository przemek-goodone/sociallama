import Image from "next/image";
import styles from "./Services.module.css";

const SERVICES = [
  {
    title: "CONTENT",
    body: "Strategia to nasz punkt wyjścia: poznajemy Wasze potrzeby i możliwości, grupę docelową oraz wartości i charakter marki, by zbudować skuteczną komunikację w mediach społecznościowych. Na tej bazie wyznaczamy mierzalne cele, dobieramy właściwe narzędzia, na bieżąco monitorujemy działania, konsekwentnie realizujemy plan i regularnie raportujemy wyniki.",
  },
  {
    title: "SPRZEDAŻ",
    body: "Tworząc ofertę dla Twojej marki dbamy o to, by komunikacja spełniała wypadkowo swoją najważniejszą rolę: sprzedaż produktów lub usług. Skuteczność naszych działań mierzymy nie tylko wskaźnikami w social mediach, ale przede wszystkim — sukcesem Twojego biznesu.",
  },
  {
    title: "KREACJE I WIDEO",
    body: "Grafiki, wideo, karuzele, infografiki, rolki, animacje, wizualizacje — głębokie zaplecze wideograficzne oraz copywriterskie pozwala nam oferować pełne spektrum kreacji w social mediach. W naszych strategiach dbamy o różnorodność przekazów oraz dopasowanie ich do trendów i preferencji odbiorców.",
  },
];

export default function Services() {
  return (
    <section className={styles.section} id="uslugi">
      <div className={styles.inner}>
        <header className={styles.head}>
          <p className={styles.eyebrow}>
            CZYM SIĘ ZAJMUJE
            <br />
            SOCIAL LAMA?
          </p>
          <h2 className={styles.outline} aria-label="Usługi">
            {/* Figma vector — preserves the design's conventional Ł, which the live Exo 2 font draws differently */}
            <img src="/assets/uslugi-outline.svg" alt="" />
          </h2>
        </header>

        <div className={styles.body}>
          <ul className={styles.list}>
            {SERVICES.map((s) => (
              <li key={s.title} className={styles.item}>
                <h3 className={styles.itemTitle}>{s.title}</h3>
                <p className={styles.itemBody}>{s.body}</p>
                <a href="#kontakt" className={styles.more}>
                  DOWIEDZ SIĘ WIĘCEJ
                  <Image src="/assets/arrow-up-right.svg" alt="" width={32} height={32} />
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.figure} aria-hidden="true">
            <Image
              src="/assets/lama-fotograf.png"
              alt=""
              width={573}
              height={758}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
