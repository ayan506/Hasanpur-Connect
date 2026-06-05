import Layout from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { useMetaTags } from "@/hooks/use-meta-tags";

export default function Home() {
  useMetaTags({
    title: "Home",
    description: "Hasanpur Connect - The premium local business directory for Hasanpur, India.",
  });

  return (
    <Layout>
      <Hero />
      <CategoryGrid />
      <FeaturedSection />
    </Layout>
  );
}
