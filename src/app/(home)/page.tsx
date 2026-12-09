import { OurClients } from "./components";
import EazotelAppCTA from "@/components/EazotelAppCTA";
import Hero from "./components/usa/Hero";
import Proof from "./components/usa/Proof";
import Services from "./components/usa/Services";
import Steps from "./components/usa/Steps";
import Faq from "./components/usa/Faq";
import FinalCta from "./components/usa/FinalCta";

// usa.fielmente.com: one landing page for US hotels, resorts and restaurants.
// Order: hero with the enquiry form, track record, services, how we start, clients, app, FAQ, closing CTA.
const page = () => {
  return (
    <main className="bg-white pt-[66px] lg:pt-[78px]">
      <Hero />
      <Proof />
      <Services />
      <Steps />
      <OurClients SHeading />
      <EazotelAppCTA />
      <Faq />
      <FinalCta />
    </main>
  );
};

export default page;
