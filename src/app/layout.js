import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import { Footer, Navbar } from "@/components/ui";
import LanguageProvider from "@/providers/LanguageProvider";
import Theme from "@/providers/ThemeProvider";
import dynamic from "next/dynamic";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { bodyFont, headingFont, nepaliFont } from "./fonts";
import "./globals.css";

// Lazy-load heavy client widgets — not needed for initial paint
const LazyChatWidget = dynamic(
  () => import("@/components/chat/ChatWidget").then((mod) => ({ default: mod.ChatWidget })),
  { ssr: false }
);

const SITE_URL = "https://sarojbartaula.com";
const SITE_DESCRIPTION =
  "Saroj Bartaula is a software and AI engineer, founder of Tenslam Vision and independent filmmaker based in Barcelona, working across computer vision, human motion, simulation and Physical AI.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Saroj Bartaula",
    default: "Saroj Bartaula | AI & Software Engineer, Founder of Tenslam Vision",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    siteName: "Saroj Bartaula",
    title: "Saroj Bartaula | AI & Software Engineer, Founder of Tenslam Vision",
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    images: [
      {
        url: "/assets/saroj-bartaula.webp",
        width: 500,
        height: 500,
        alt: "Saroj Bartaula",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saroj Bartaula | AI & Software Engineer, Founder of Tenslam Vision",
    description: SITE_DESCRIPTION,
    images: ["/assets/saroj-bartaula.webp"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${bodyFont.className} ${headingFont.variable} ${nepaliFont.variable} antialiased`}>
        <ConsentAnalytics />
        <ToastContainer />
        <ErrorBoundary>
          <LanguageProvider>
            <Theme>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <LazyChatWidget />
            </Theme>
          </LanguageProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
