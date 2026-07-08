import type { CSSProperties } from "react";
import Image from "next/image";
import styles from "./PageHero.module.css";

const SOCIALS = [
  { label: "Facebook", icon: "/assets/icon-facebook.svg", href: "#" },
  { label: "TikTok", icon: "/assets/icon-tiktok.svg", href: "#" },
  { label: "Instagram", icon: "/assets/icon-instagram.svg", href: "#" },
  { label: "LinkedIn", icon: "/assets/icon-linkedin.svg", href: "#" },
];

export default function PageHero({
  title,
  description,
  llamaSrc = "/assets/hero-llama-54091d.png",
  llamaW = 1451,
  llamaH = 1575,
  llamaWidth,
  llamaRight,
  titleSize,
}: {
  title: string;
  description?: string;
  llamaSrc?: string;
  llamaW?: number;
  llamaH?: number;
  llamaWidth?: string;
  llamaRight?: string;
  titleSize?: string;
}) {
  const heroStyle =
    llamaWidth || llamaRight || titleSize
      ? ({
          ...(llamaWidth ? { "--llama-w": llamaWidth } : {}),
          ...(llamaRight ? { "--llama-r": llamaRight } : {}),
          ...(titleSize ? { "--title-size": titleSize } : {}),
        } as CSSProperties)
      : undefined;
  return (
    <section className={styles.hero} style={heroStyle}>
      <div className={styles.inner}>
        <div className={styles.headline}>
          <h1 className={styles.title}>
            {title.split("\n").map((line, i) => (
              <span key={i} className={styles.titleLine}>
                {line || " "}
              </span>
            ))}
          </h1>
          {description ? (
            <p className={styles.desc}>{description}</p>
          ) : (
            <p className={styles.brand}>WITH SOCIAL LAMA</p>
          )}
        </div>

        <Image
          className={styles.llama}
          src={llamaSrc}
          alt="Lama w okularach przeciwsłonecznych — maskotka Social Lama"
          width={llamaW}
          height={llamaH}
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
