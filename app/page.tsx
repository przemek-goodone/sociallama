import Nav from "./components/Nav";
import Hero from "./components/Hero";
import ClientLogos from "./components/ClientLogos";
import WhyThatWorks from "./components/WhyThatWorks";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import Marquee from "./components/Marquee";
import Testimonial from "./components/Testimonial";
import JoinCta from "./components/JoinCta";
import NewsLama from "./components/NewsLama";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ClientLogos />
        <WhyThatWorks />
        <Services />
        <HowItWorks />
        <Marquee />
        <Testimonial />
        <JoinCta />
        <NewsLama />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
