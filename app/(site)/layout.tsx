import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-josefin",
});

// Render every site page on each request so CMS edits show up immediately.
// Time-based ISR (`revalidate`) doesn't work on Amplify: regenerated pages are
// never persisted, so visitors got the build-time copy (x-nextjs-cache: STALE).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Connell Boyce",
  description: "Full Stack Developer, always learning!",
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "Connell Boyce" }],
    },
  },
};

const navItems = [
  {
    title: "About",
    href: "/#about",
  },
  {
    title: "Services",
    href: "/services",
  },
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Projects",
    href: "/#projects",
  },
  {
    title: "Contact",
    href: "/#contact",
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${josefinSans.variable} flex min-h-dvh flex-col font-sans`}>
        <Header navItems={navItems} />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
