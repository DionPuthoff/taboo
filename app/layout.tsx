import type { Metadata, Viewport } from "next";
import { Alegreya, Alegreya_SC, Rye, Zilla_Slab } from "next/font/google";
import "./globals.css";
import { STAGE_SCALE_SCRIPT } from "../components/frontier/Stage";

const rye = Rye({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-rye",
  display: "swap",
});

const alegreyaSc = Alegreya_SC({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-sc",
  display: "swap",
});

const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["500", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const zillaSlab = Zilla_Slab({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-slab",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Outlawed",
  description: "A Wild West party game: describe the wanted word without saying any of the outlawed ones.",
  manifest: "/manifest.webmanifest",
  applicationName: "Outlawed",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Outlawed",
  },
  icons: {
    icon: "/icons/icon-192.svg",
    apple: "/icons/icon-192.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#1a0f08",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${rye.variable} ${alegreyaSc.variable} ${alegreya.variable} ${zillaSlab.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: STAGE_SCALE_SCRIPT }} />
        {/* Fetch every sheet and drawing up front so no screen waits on its art. */}
        {["paper-blank", "ink-mesa", "ink-rider", "tintype-sunset", "tintype-deputies"].map((name) => (
          <link key={name} rel="preload" as="image" href={`/art/${name}.webp`} type="image/webp" />
        ))}
      </head>
      <body className="min-h-screen overflow-hidden bg-table font-serif text-ink antialiased">
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}

function ServiceWorkerRegister() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', function () {
              navigator.serviceWorker.register('/sw.js').catch(function () {});
            });
          }
        `,
      }}
    />
  );
}
