"use client";
import { useState, useEffect, useRef } from "react";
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

  const [collapsed, setCollapsed] = useState(false);
  const heroWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const el = heroWrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setCollapsed(rect.top < window.innerHeight);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="public-homepage">
      <Navbar items={navItems} collapsed={collapsed} />
      <div ref={heroWrapRef}>
        <Hero />
      </div>
      <About />
      <ProjectsSection />
      <TechStackSection />
      <LatestBlogSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
