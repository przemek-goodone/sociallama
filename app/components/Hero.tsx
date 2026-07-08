import Image from "next/image";
import styles from "./Hero.module.css";

const SOCIALS = [
  { label: "Facebook", icon: "/assets/icon-facebook.svg", href: "#" },
  { label: "TikTok", icon: "/assets/icon-tiktok.svg", href: "#" },
  { label: "Instagram", icon: "/assets/icon-instagram.svg", href: "#" },
  { label: "LinkedIn", icon: "/assets/icon-linkedin.svg", href: "#" },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.inner}>
        <h1 className={styles.headline}>
          <span className={styles.strategy}>STRATEGY</span>
          <span className={styles.works}>THAT WORKS</span>
          <span className={styles.brand}>WITH SOCIAL LAMA</span>
        </h1>

        <Image
          className={styles.llama}
          src="/assets/hero-llama-54091d.png"
          alt="Lama w okularach przeciwsłonecznych — maskotka Social Lama"
          width={1451}
          height={1575}
          priority
        />

        <ul className={styles.socials} aria-label="Social media">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a href={s.href} className={styles.socialBtn} aria-label={s.label}>
                <Image src={s.icon} alt="" width={24} height={24} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
