import Image from "next/image";
import styles from "./NewsLama.module.css";

const POSTS = [
  { title: "Tytuł bloga nr 1", date: "12.12.2025 / FACEBOOK" },
  { title: "Tytuł bloga nr 2", date: "12.12.2025 / FACEBOOK" },
  { title: "Tytuł bloga nr 3", date: "12.12.2025 / FACEBOOK" },
];

const EXCERPT =
  "Poznając Wasze potrzeby, możliwości, grupę docelową oraz wartości i cechy marki, zbudujemy skuteczną komunikację w mediach społecznościowych. Dzięki odpowiednio zaplanowanej strategii, wyznaczamy mierzalne cele, dobieramy właściwe narzędzia.";

export default function NewsLama() {
  return (
    <section className={styles.section} id="blog">
      <div className={styles.inner}>
        <h2 className={styles.heading}>
          News<span className={styles.accent}>LAMA</span>
        </h2>

        <ul className={styles.grid}>
          {POSTS.map((post) => (
            <li key={post.title} className={styles.card}>
              <div className={styles.thumb}>
                <Image src="/assets/blog.png" alt="" width={442} height={295} />
                <span className={styles.tag}>{post.date}</span>
              </div>
              <h3 className={styles.title}>{post.title}</h3>
              <p className={styles.excerpt}>{EXCERPT}</p>
              <a href="#blog" className={styles.read}>
                PRZECZYTAJ
                <Image src="/assets/arrow-up-right.svg" alt="" width={32} height={32} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
