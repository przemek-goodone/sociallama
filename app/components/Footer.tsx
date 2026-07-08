import Image from "next/image";
import styles from "./Footer.module.css";

const NAV = ["O NAS", "USŁUGI", "SZKOLENIA I KURS", "BLOG", "KONTAKT"];

const SOCIALS = [
  { label: "Facebook", icon: "/assets/icon-facebook.svg" },
  { label: "TikTok", icon: "/assets/icon-tiktok.svg" },
  { label: "Instagram", icon: "/assets/icon-instagram.svg" },
  { label: "LinkedIn", icon: "/assets/icon-linkedin.svg" },
];

export default function Footer() {
  return (
    <footer className={styles.footer} id="kontakt">
      <div className={styles.top}>
        <div className={styles.brand}>
          <Image
            className={styles.logo}
            src="/assets/footer-logo.svg"
            alt="Social Lama"
            width={186}
            height={129}
          />
          <div className={styles.navs}>
            <nav className={styles.navCol}>
              <p className={styles.navLabel}>NAWIGACJA</p>
              {NAV.map((l) => (
                <a key={l} href="#" className={styles.navLink}>
                  {l}
                </a>
              ))}
            </nav>
            <nav className={styles.navCol}>
              <p className={styles.navLabel}>OFERTA</p>
              {NAV.map((l) => (
                <a key={l} href="#" className={styles.navLink}>
                  {l}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className={styles.contact}>
          <h2 className={styles.headline}>POROZMAWIAJMY O TWOJEJ MARCE</h2>

          <dl className={styles.details}>
            <div className={styles.detail}>
              <dt>TELEFON</dt>
              <dd>
                <a href="tel:+48796996118">+48 796 996 118</a>
              </dd>
            </div>
            <div className={styles.detail}>
              <dt>EMAIL</dt>
              <dd>
                <a href="mailto:halohalo@sociallama.pl">halohalo@sociallama.pl</a>
              </dd>
            </div>
            <div className={styles.detail}>
              <dt>ADRES</dt>
              <dd>
                ul. Płocka 9/11B
                <br />
                01-231 Warszawa
              </dd>
            </div>
            <div className={styles.detail}>
              <dt>SOCIAL MEDIA</dt>
              <dd>
                <ul className={styles.socials}>
                  {SOCIALS.map((s) => (
                    <li key={s.label}>
                      <a href="#" className={styles.socialBtn} aria-label={s.label}>
                        <Image src={s.icon} alt="" width={24} height={24} />
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className={styles.bar}>
        <p>
          Copyright 2025 sociallama. All <span>rights reserved</span>.
        </p>
        <p className={styles.legal}>
          <a href="#">Polityka prywatności</a>
          <span aria-hidden="true">|</span>
          <a href="#">Regulamin</a>
          <span aria-hidden="true">|</span>
          <a href="#">Cookies</a>
        </p>
      </div>
    </footer>
  );
}
