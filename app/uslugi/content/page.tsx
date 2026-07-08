import type { Metadata } from "next";
import Nav from "../../components/Nav";
import PageHero from "../../components/PageHero";
import PlatformSection from "../../components/PlatformSection";
import Marquee from "../../components/Marquee";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Content — Social Lama",
  description:
    "Content w social mediach — strategia, kreatywna komunikacja i skuteczne kampanie na Facebooku, Instagramie, X, Pinterest i LinkedIn.",
};

const HERO_DESC =
  "Social Lama to agencja social media zajmująca się kompleksową obsługą komunikacji marki w mediach społecznościowych oraz prowadzeniem efektywnej reklamy na Facebooku, Instagramie i pozostałych mediach społecznościowych.";

const SECTION_DESC =
  "Social Lama to agencja social media zajmująca się kompleksową obsługą komunikacji marki w mediach społecznościowych oraz prowadzeniem efektywnej reklamy na Facebooku, Instagramie i pozostałych mediach społecznościowych.\n\nPrzygotujemy skuteczną strategię, opracujemy kreatywną komunikację, zajmiemy się Twoją społecznością i stworzymy efektywną kampanię reklamową.";

const BLOG_LINKS = [
  { label: "BLOG TYTUŁ NR 1", href: "#" },
  { label: "BLOG TYTUŁ NR 1", href: "#" },
  { label: "BLOG TYTUŁ NR 1", href: "#" },
];

const PLATFORMS = [
  {
    name: "FACEBOOK",
    image: "/assets/cube-facebook-70862a.png",
    imageW: 1563,
    imageH: 1375,
    reverse: false,
    variant: "sand" as const,
  },
  {
    name: "PINTEREST",
    image: "/assets/cube-pinterest-6e33ed.png",
    imageW: 1370,
    imageH: 1267,
    reverse: true,
    variant: "white" as const,
  },
  {
    name: "X",
    image: "/assets/cube-x-5d9863.png",
    imageW: 1349,
    imageH: 1306,
    reverse: false,
    variant: "sand" as const,
  },
  {
    name: "LINKEDIN",
    image: "/assets/cube-linkedin.png",
    imageW: 2048,
    imageH: 2048,
    reverse: true,
    variant: "white" as const,
  },
];

export default function ContentPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title="CONTENT"
          description={HERO_DESC}
          llamaSrc="/assets/content-llama-3f48b5.png"
          llamaW={1755}
          llamaH={1575}
          titleSize="clamp(2.25rem, 6.5vw, 120px)"
          llamaWidth="clamp(390px, 50vw, 920px)"
          llamaRight="var(--gutter)"
        />
        {PLATFORMS.map((p) => (
          <PlatformSection
            key={p.name}
            name={p.name}
            description={SECTION_DESC}
            image={p.image}
            imageW={p.imageW}
            imageH={p.imageH}
            blogLinks={BLOG_LINKS}
            reverse={p.reverse}
            variant={p.variant}
          />
        ))}
        <Marquee variant="plum" />
      </main>
      <Footer />
    </>
  );
}
