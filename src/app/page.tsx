import Hero from "@/components/public/Hero";
import About from "@/components/public/About";
import ProjectsSection from "@/components/public/ProjectsSection";
import TechStackSection from "@/components/public/TechStackSection";
import LatestBlogSection from "@/components/public/LatestBlogSection";
import ContactSection from "@/components/public/ContactSection";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";

export default function Home() {
  const navItems = [
    { label: "Home", href: "/", match: "/" },
    { label: "Blogs", href: "/blogs", match: "/blogs" },
    { label: "Contact", href: "/#contact", match: "/#contact" },
  ];

  return (
    <div className="public-homepage">
      <Navbar items={navItems} />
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
