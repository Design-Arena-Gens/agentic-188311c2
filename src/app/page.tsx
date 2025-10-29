import { AtelierExperience } from "@/components/AtelierExperience";
import { CollectionGrid } from "@/components/CollectionGrid";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Journal } from "@/components/Journal";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Testimonials } from "@/components/Testimonials";
import { VisitAndNewsletter } from "@/components/VisitAndNewsletter";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <CollectionGrid />
      <ProductShowcase />
      <AtelierExperience />
      <Journal />
      <Testimonials />
      <VisitAndNewsletter />
      <Footer />
    </>
  );
}
