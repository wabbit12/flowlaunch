import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Product from "@/components/Product";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import ClosingCta from "@/components/ClosingCta";

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <SocialProof />
      <Product />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <Faq />
      <ClosingCta />
    </Layout>
  );
}
