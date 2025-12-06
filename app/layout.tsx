import Container from "@/components/ui/container";
import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PodcastContextProvider from "@/context/PodcastContext";
import ArticleContextProvider from "@/context/ArticleContext";
import { BASE_URL } from "@/lib/constants";
import { OrganizationSchema, WebsiteSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Magazine | Art & Life",
    template: "%s | Magazine",
  },
  description: "Articles, podcasts and news from the Berlin cultural scene. Explore art, culture, and life through our curated content.",
  keywords: ["magazine", "art", "life", "culture", "Berlin", "articles", "podcasts", "news", "cultural scene"],
  authors: [{ name: "Magazine" }],
  creator: "Magazine",
  publisher: "Magazine",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Magazine | Art & Life",
    title: "Magazine | Art & Life",
    description: "Articles, podcasts and news from the Berlin cultural scene. Explore art, culture, and life through our curated content.",
    images: [
      {
        url: "/logos/magazine.jpg",
        width: 1200,
        height: 630,
        alt: "Magazine | Art & Life",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magazine | Art & Life",
    description: "Articles, podcasts and news from the Berlin cultural scene. Explore art, culture, and life through our curated content.",
    images: ["/logos/magazine.jpg"],
    creator: "@magazine",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="icon"
          href="/logos/MagazineFavicon.svg"
          type="image/x-icon"
        />
        <OrganizationSchema />
        <WebsiteSchema />
      </head>
      <body>
        <ArticleContextProvider>
          <PodcastContextProvider>
            <Container>
              <Header />
              {children}
              <Footer />
            </Container>
          </PodcastContextProvider>
        </ArticleContextProvider>
      </body>
    </html>
  );
}
