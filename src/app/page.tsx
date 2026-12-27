import Hero from "@/components/public/Hero";
import About from "@/components/public/About";
import ProjectsSection from "@/components/public/ProjectsSection";
import TechStackSection from "@/components/public/TechStackSection";
import LatestBlogSection from "@/components/public/LatestBlogSection";
import ContactSection from "@/components/public/ContactSection";
import Footer from "@/components/shared/Footer";

export default function Home() {
  return (
    <div className="public-homepage">
      <Hero />
      <About />
      <ProjectsSection />
      <TechStackSection />
      <LatestBlogSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
