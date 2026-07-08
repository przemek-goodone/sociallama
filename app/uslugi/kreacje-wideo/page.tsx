import type { Metadata } from "next";
import Nav from "../../components/Nav";
import PageHero from "../../components/PageHero";
import KreacjeIntro from "../../components/KreacjeIntro";
import Marquee from "../../components/Marquee";
import DieaSection from "../../components/DieaSection";
import Showreel from "../../components/Showreel";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Kreacje & Wideo — Social Lama",
  description:
    "Kreacje i wideo w social mediach — obsługa graficzna, realizacje wideo i animacje. Agencja graficzna DIEA.",
};

const HERO_DESC =
  "Social Lama to agencja social media zajmująca się kompleksową obsługą komunikacji marki w mediach społecznościowych oraz prowadzeniem efektywnej reklamy na Facebooku, Instagramie i pozostałych mediach społecznościowych.";

export default function KreacjeWideoPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title={"KREACJE\n& WIDEO"}
          description={HERO_DESC}
          llamaSrc="/assets/content-llama-3f48b5.png"
          llamaW={1755}
          llamaH={1575}
          titleSize="clamp(2.25rem, 6.5vw, 120px)"
          llamaWidth="clamp(390px, 50vw, 920px)"
          llamaRight="var(--gutter)"
        />
        <KreacjeIntro />
        <Marquee variant="plum" />
        <DieaSection />
        <Showreel />
      </main>
      <Footer />
    </>
  );
}
