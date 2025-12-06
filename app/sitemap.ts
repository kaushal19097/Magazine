import { MetadataRoute } from "next";
import { getArticles } from "@/app/functions/getArticles";
import { getPodcasts } from "@/app/functions/getPodcasts";
import { BASE_URL } from "@/lib/constants";

// Remove trailing slash from BASE_URL for sitemap URLs
const baseUrl = BASE_URL.replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/magazine`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/authors`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/podcasts`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  // Dynamic article pages
  const articles = await getArticles();
  const articlePages: MetadataRoute.Sitemap = articles.flatMap((authorData) =>
    authorData.articles.map((article) => ({
      url: `${baseUrl}/magazine/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }))
  );

  // Dynamic author pages
  const authorPages: MetadataRoute.Sitemap = articles.map((authorData) => ({
    url: `${baseUrl}/authors/${authorData.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  // Dynamic podcast pages
  const podcasts = await getPodcasts();
  const podcastPages: MetadataRoute.Sitemap = podcasts.map((podcast) => ({
    url: `${baseUrl}/podcasts/${podcast.slug}`,
    lastModified: new Date(podcast.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...articlePages, ...authorPages, ...podcastPages];
}

