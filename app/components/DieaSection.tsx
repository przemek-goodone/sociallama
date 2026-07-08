import Image from "next/image";
import styles from "./DieaSection.module.css";

export default function DieaSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.figure}>
          <Image src="/assets/stock-diea.jpg" alt="Realizacja graficzna agencji DIEA" width={1200} height={860} />
        </div>

        <div className={styles.text}>
          <Image
            className={styles.logo}
            src="/assets/diea-logo.png"
            alt="DIEA"
            width={319}
            height={104}
          />
          <h2 className={styles.heading}>Agencja graficzna DIEA</h2>
          <p className={styles.desc}>
            Social Lama to agencja social media zajmująca się kompleksową obsługą
            komunikacji marki w mediach społecznościowych oraz prowadzeniem efektywnej
            reklamy na Facebooku, Instagramie i pozostałych mediach społecznościowych.
          </p>
          <p className={styles.desc}>
            Przygotujemy skuteczną strategię, opracujemy kreatywną komunikację, zajmiemy
            się Twoją społecznością i stworzymy efektywną kampanię reklamową.
          </p>
        </div>
      </div>
    </section>
  );
}
