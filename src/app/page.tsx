import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Work from "@/components/site/Work";
import Pricing from "@/components/site/Pricing";
import Funding from "@/components/site/Funding";
import Services from "@/components/site/Services";
import Process from "@/components/site/Process";
import About from "@/components/site/About";
import Faq from "@/components/site/Faq";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main id="main">
        <Hero />
        <div className="wrap">
          <Work />
        </div>
        <div className="band">
          <div className="wrap">
            <Pricing />
          </div>
        </div>
        <div className="funding-bridge">
          <div className="wrap pad">
            <Funding />
          </div>
        </div>
        <div className="wrap">
          <Services />
          <Process />
        </div>
        <div className="band">
          <div className="wrap">
            <About />
          </div>
        </div>
        <div className="wrap">
          <Faq />
        </div>
      </main>

      <div className="cta-band">
        <div className="wrap">
          <Contact />
        </div>
        <Footer />
      </div>
    </>
  );
}
