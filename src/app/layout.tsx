import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "../../poppins/Poppins-Thin.ttf", weight: "100", style: "normal" },
    { path: "../../poppins/Poppins-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "../../poppins/Poppins-Light.ttf", weight: "300", style: "normal" },
    { path: "../../poppins/Poppins-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../poppins/Poppins-Medium.ttf", weight: "500", style: "normal" },
    { path: "../../poppins/Poppins-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../../poppins/Poppins-Bold.ttf", weight: "700", style: "normal" },
    { path: "../../poppins/Poppins-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "../../poppins/Poppins-Black.ttf", weight: "900", style: "normal" },
    { path: "../../poppins/Poppins-Italic.ttf", weight: "400", style: "italic" },
    { path: "../../poppins/Poppins-BoldItalic.ttf", weight: "700", style: "italic" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arya — Software Developer",
  description: "Arya's personal portfolio website.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
