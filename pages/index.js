import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import SectionsOverview from "@/components/SectionsOverview";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <SectionsOverview />
      <HowItWorks />
      <Pricing />
      <Faq />
    </Layout>
  );
}

