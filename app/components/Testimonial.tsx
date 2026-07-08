import styles from "./Testimonial.module.css";

export default function Testimonial() {
  return (
    <section className={styles.section}>
      <figure className={styles.inner}>
        <span className={styles.mark} aria-hidden="true">
          &ldquo;
        </span>
        <blockquote className={styles.quote}>
          Od blisko dwóch lat współpracujemy z agencją Social Lama przy działaniach na
          TikToku oraz YouTube i z pełnym przekonaniem możemy ją polecić. Zespół
          wyróżnia się dużą wiedzą i kompetencjami, a także partnerskim podejściem do
          współpracy — zawsze możemy liczyć na zaangażowanie, sprawną komunikację i
          realne wsparcie w realizacji celów.
        </blockquote>
        <figcaption className={styles.author}>
          <span className={styles.name}>Małgorzata Radomska</span>
          <span className={styles.company}>iRobot Polska</span>
        </figcaption>
      </figure>
    </section>
  );
}
