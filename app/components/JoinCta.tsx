import Image from "next/image";
import styles from "./JoinCta.module.css";

export default function JoinCta() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <h2 className={styles.heading}>
            <span className={styles.light}>POTRZEBUJESZ WSPARCIA W </span>
            <span className={styles.bold}>FACEBOOKU?</span>
          </h2>
          <a href="#kontakt" className={styles.button}>
            NAPISZ DO NAS
            <Image src="/assets/arrow-up-right.svg" alt="" width={32} height={32} />
          </a>
        </div>
        <Image
          className={styles.figure}
          src="/assets/lama-dolacz.png"
          alt=""
          width={847}
          height={702}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
