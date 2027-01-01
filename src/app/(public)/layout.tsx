import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/#contact" },
];

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar items={NAV_ITEMS} />
      <div
        aria-hidden="true"
        style={{
          height: "14px",
          background: "var(--color-burgundy)",
          marginTop: "60px",
          flexShrink: 0,
        }}
      />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}
