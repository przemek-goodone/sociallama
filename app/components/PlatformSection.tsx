import Image from "next/image";
import styles from "./PlatformSection.module.css";

type BlogLink = { label: string; href: string };

export default function PlatformSection({
  name,
  description,
  image,
  imageW,
  imageH,
  blogLinks,
  reverse = false,
  variant = "sand",
}: {
  name: string;
  description: string;
  image: string;
  imageW: number;
  imageH: number;
  blogLinks: BlogLink[];
  reverse?: boolean;
  variant?: "sand" | "white";
}) {
  return (
    <section
      className={`${styles.section} ${styles[variant]} ${reverse ? styles.reverse : ""}`}
    >
      <div className={styles.inner}>
        <div className={styles.figure}>
          <Image src={image} alt="" width={imageW} height={imageH} />
        </div>

        <div className={styles.text}>
          <h2 className={styles.heading}>{name}</h2>
          <p className={styles.desc}>{description}</p>

          <div className={styles.readMore}>
            <p className={styles.readLabel}>PRZECZYTAJ RÓWNIEŻ</p>
            <ul className={styles.blogList}>
              {blogLinks.map((b, i) => (
                <li key={i}>
                  <a href={b.href} className={styles.blogLink}>
                    {b.label}
                    <Image src="/assets/arrow-up-right.svg" alt="" width={32} height={32} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
