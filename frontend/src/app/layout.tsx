import type { Metadata } from "next";
import localFont from "next/font/local";
import { THEME_STORAGE_KEY } from "@/lib/theme";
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

export const metadata: Metadata = {
  title: "Hassan Samir Alloush | Full-Stack Developer",
  description:
    "Portfolio of Hassan Samir Alloush, a full-stack developer specialising in MERN, Next.js, and NestJS.",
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
        {children}
      </body>
    </html>
  );
}
