import type { Metadata } from "next";
import Nav from "../components/Nav";
import PageHero from "../components/PageHero";
import Industries from "../components/Industries";
import Marquee from "../components/Marquee";
import JoinCta from "../components/JoinCta";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Branże — Social Lama",
  description:
    "Branże, w których działa Social Lama: nieruchomości, edukacja, moda, zdrowie, retail i e-commerce oraz usługi biznesowe.",
};

export default function BranzePage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero title="BRANŻE" />
        <Industries />
        <Marquee variant="plum" />
        <JoinCta />
      </main>
      <Footer />
    </>
  );
}
