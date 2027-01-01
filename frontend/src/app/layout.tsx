import type { Metadata } from "next";
import localFont from "next/font/local";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { MotionProvider } from "@/components/Motion";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const initializeTheme = `
  try {
    document.documentElement.classList.toggle(
      "dark", localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}) !== "light"
    );
  } catch {}
`;

const url = "https://hassan-portfolio-ayv.pages.dev";
const title = "Hassan Samir Alloush | Full-Stack Developer";
const description = "Explore Product Copilot, OLEA and ApplyFlow, three full-stack systems built by Hassan Samir Alloush with Next.js, NestJS, Laravel and Gemini AI.";
const images = [{ url: "/images/hassan-avatar.jpg", alt: "Hassan Samir Alloush" }];
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hassan Samir Alloush",
  jobTitle: "Full-Stack Developer",
  url,
  image: url + images[0].url,
  sameAs: ["https://github.com/hassan-developer-7"],
};

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title, description,
  alternates: { canonical: url },
  openGraph: { type: "profile", url, title, description, images },
  twitter: { card: "summary", title, description, images },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full overflow-x-hidden scroll-smooth antialiased motion-reduce:scroll-auto`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body className="flex min-h-full flex-col overflow-x-hidden bg-background text-foreground">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
