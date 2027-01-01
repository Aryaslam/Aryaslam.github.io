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

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/#contact" },
];

export default function Home() {
  const [collapsed, setCollapsed] = useState(true);
  const heroWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setCollapsed(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: "-60px 0px 0px 0px",
        threshold: 0,
      }
    );

    if (heroWrapRef.current) {
      observer.observe(heroWrapRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="public-homepage">
      <Navbar items={NAV_ITEMS} collapsed={collapsed} />
      <main>
        <div ref={heroWrapRef}>
          <Hero />
        </div>
        <About />
        <ProjectsSection />
        <TechStackSection />
        <LatestBlogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
