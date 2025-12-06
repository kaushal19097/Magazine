import { PodcastType, getPodcasts } from "@/app/functions/getPodcasts";
import LatestPodcasts from "@/components/LatestPodcasts/LatestPodcasts";
import PostNavigation from "@/components/PostNavigation";
import PodcastContextProvider from "@/context/PodcastContext";
import AnimatedSidebar from "./AnimatedSidebar";
import AnimatedContent from "./AnimatedContent";
import type { Metadata } from "next";
import { generateMetadata as genMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { title: string };
}): Promise<Metadata> {
  const podcast: PodcastType[] = await getPodcasts();

  const podcastData = podcast.find(
    (podcast: PodcastType) => podcast.slug === params.title
  );

  if (!podcastData) {
    return genMetadata({
      title: "Podcast not found",
      description: "The podcast episode you're looking for does not exist.",
      url: `/podcasts/${params.title}`,
    });
  }

  const podcastImage = podcastData.img || "/logos/magazine.jpg";
  const podcastDescription = podcastData.content?.[0]?.summary || `Listen to ${podcastData.title}, Episode ${podcastData.episode} on Magazine.`;

  return genMetadata({
    title: podcastData.title,
    description: podcastDescription,
    url: `/podcasts/${params.title}`,
    image: podcastImage,
    imageAlt: podcastData.imgAlt || podcastData.title,
    type: "article",
    publishedTime: podcastData.date,
    keywords: ["podcast", "episode", podcastData.episode, "magazine", "Berlin", "culture"],
  });
}

export default async function PodcastDetails({
  params,
}: {
  params: { title: string };
}) {
  try {
    const podcast: PodcastType[] = await getPodcasts();

    const podcastData = podcast.find(
      (podcast: PodcastType) => podcast.slug === params.title
    );

    if (!podcastData) {
      notFound();
    }

    return (
      <main className="max-w-[95rem] w-full mx-auto px-4 md:pt-8 sm:pt-4 xs:pt-2 lg:pb-4 md:pb-4 sm:pb-2 xs:pb-2">
        <PostNavigation href="/podcasts">Podcast</PostNavigation>
        
        <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12 mt-8 lg:items-start">
          <AnimatedSidebar podcastData={podcastData} />
          <AnimatedContent podcastData={podcastData} />
        </div>
        <section className="mt-16 md:mt-24">
          <h2 className="text-blog-subheading border-t-2 border-black pt-12 pb-8 md:pb-12">
            Latest Episodes
          </h2>
          <PodcastContextProvider limit={3}>
            <LatestPodcasts />
          </PodcastContextProvider>
        </section>
      </main>
    );
  } catch (error) {
    console.error("Error in PodcastDetails component:", error);
    return <div>Error loading podcast details</div>;
  }
}
