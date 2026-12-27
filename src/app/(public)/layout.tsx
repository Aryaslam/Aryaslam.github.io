import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: "Home", href: "/", match: "/" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <Navbar items={navItems} />
      <main>{children}</main>
      <Footer />
    </>
  );
}
