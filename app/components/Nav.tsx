import Image from "next/image";
import Link from "next/link";
import styles from "./Nav.module.css";

type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const LINKS: NavLink[] = [
  { label: "O NAS", href: "/#o-nas" },
  {
    label: "USŁUGI",
    href: "/#uslugi",
    children: [
      { label: "Content", href: "/uslugi/content" },
      { label: "Sprzedaż", href: "/#uslugi" },
      { label: "Kreacje & Wideo", href: "/uslugi/kreacje-wideo" },
    ],
  },
  { label: "SZKOLENIA I KURSY", href: "/#szkolenia" },
  { label: "BRANŻE", href: "/branze" },
  { label: "KONTAKT", href: "/#kontakt" },
];

export default function Nav() {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="Social Lama — strona główna">
          <Image src="/assets/logo.svg" alt="Social Lama" width={105} height={73} priority />
        </Link>

        <nav className={styles.links} aria-label="Główna nawigacja">
          {LINKS.map((link) =>
            link.children ? (
              <div key={link.label} className={styles.dropdown}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                  <Image
                    className={styles.caret}
                    src="/assets/caret-down.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </Link>
                <div className={styles.submenu}>
                  {link.children.map((child) => (
                    <Link key={child.label} href={child.href} className={styles.subLink}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={link.label} href={link.href} className={styles.link}>
                {link.label}
              </Link>
            )
          )}
        </nav>

        <Link href="/#kontakt" className={styles.cta}>
          POROZMAWIAJMY O TWOIM BIZNESIE
          <Image src="/assets/arrow-up-right.svg" alt="" width={32} height={32} />
        </Link>
      </div>
    </header>
  );
}
