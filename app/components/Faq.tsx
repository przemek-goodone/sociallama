"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./Faq.module.css";

const ITEMS = [
  {
    q: "Pytanie nr 1",
    a: "Poznając Wasze potrzeby, możliwości, grupę docelową oraz wartości i cechy marki, zbudujemy skuteczną komunikację w mediach społecznościowych.",
  },
  {
    q: "Pytanie nr 2",
    a: "Poznając Wasze potrzeby, możliwości, grupę docelową oraz wartości i cechy marki, zbudujemy skuteczną komunikację w mediach społecznościowych.",
  },
  {
    q: "Pytanie nr 3",
    a: "Poznając Wasze potrzeby, możliwości, grupę docelową oraz wartości i cechy marki, zbudujemy skuteczną komunikację w mediach społecznościowych.",
  },
  {
    q: "Pytanie nr 4",
    a: "Poznając Wasze potrzeby, możliwości, grupę docelową oraz wartości i cechy marki, zbudujemy skuteczną komunikację w mediach społecznościowych.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <h2 className={styles.heading}>
            NAJCZĘŚCIEJ
            <br />
            ZADAWANE PYTANIA
          </h2>

          <ul className={styles.list}>
            {ITEMS.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={i} className={styles.item}>
                  <button
                    className={styles.row}
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className={`${styles.num} ${isOpen ? styles.active : ""}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`${styles.q} ${isOpen ? styles.active : ""}`}>
                      {item.q}
                    </span>
                    <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}>
                      <Image src="/assets/icon-plus.svg" alt="" width={28} height={28} />
                    </span>
                  </button>
                  <div className={`${styles.answer} ${isOpen ? styles.answerOpen : ""}`}>
                    <p>{item.a}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <Image
          className={styles.figure}
          src="/assets/lama-manifest.png"
          alt=""
          width={631}
          height={802}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
