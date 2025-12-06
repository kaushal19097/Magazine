import type { Metadata } from "next";
import { BASE_URL } from "./constants";

export interface GenerateMetadataParams {
  title: string;
  description: string;
  url?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  authors?: string[];
  keywords?: string[];
  noindex?: boolean;
}

const defaultImage = "/logos/magazine.jpg";
const defaultImageAlt = "Magazine | Art & Life";

export function generateMetadata({
  title,
  description,
  url,
  image = defaultImage,
  imageAlt = defaultImageAlt,
  type = "website",
  publishedTime,
  authors,
  keywords,
  noindex = false,
}: GenerateMetadataParams): Metadata {
  const fullUrl = url ? `${BASE_URL}${url.replace(/^\//, "")}` : BASE_URL;
  const fullImageUrl = image.startsWith("http") ? image : `${BASE_URL}${image.replace(/^\//, "")}`;

  const metadata: Metadata = {
    title,
    description,
    ...(keywords && { keywords }),
    ...(authors && { authors: authors.map((author) => ({ name: author })) }),
    openGraph: {
      title,
      description,
      url: fullUrl,
      type,
      ...(publishedTime && { publishedTime }),
      ...(authors && { authors }),
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImageUrl],
    },
    alternates: {
      canonical: fullUrl,
    },
    ...(noindex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };

  return metadata;
}

