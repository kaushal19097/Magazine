import formatString from "@/app/functions/formatString";
import { getArticles } from "@/app/functions/getArticles";
import PostNavigation from "@/components/PostNavigation";
import AnimatedSidebar from "./AnimatedSidebar";
import AnimatedContent from "./AnimatedContent";
import AnimatedAuthorArticles from "./AnimatedAuthorArticles";
import type { Metadata } from "next";
import { generateMetadata as genMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

type AuthorData = {
  author: string;
  job: string;
  city: string;
  avatar: string;
  imgAlt: string;
  slug: string;
  biography?: {
    summary: string;
    body: string;
  };
  articles: ArticleData[];
};

type ArticleData = {
  title: string;
  img: string;
  date: string;
  read: string;
  label: string;
  slug: string;
};

export async function generateMetadata({
  params,
}: {
  params: { author: string };
}): Promise<Metadata> {
  const authors: AuthorData[] = await getArticles();

  const decodedAuthor = decodeURIComponent(params.author);

  const authorData = authors.find(
    (author: AuthorData) => author.slug === decodedAuthor
  );

  if (!authorData) {
    return genMetadata({
      title: "Author Not Found",
      description: "The author you're looking for does not exist.",
      url: `/authors/${params.author}`,
    });
  }

  const authorImage = authorData.avatar || "/logos/magazine.jpg";
  const authorDescription = authorData.biography?.summary || `Read articles by ${authorData.author}, ${authorData.job} from ${authorData.city}.`;

  return genMetadata({
    title: authorData.author,
    description: authorDescription,
    url: `/authors/${params.author}`,
    image: authorImage,
    imageAlt: authorData.imgAlt || `${authorData.author} - ${authorData.job}`,
    type: "profile",
    keywords: [authorData.author, authorData.job, authorData.city, "author", "magazine", "writer"],
    authors: [authorData.author],
  });
}

export default async function AuthorDetails({
  params,
}: {
  params: { author: string };
}) {
  try {
    const authors: AuthorData[] = await getArticles();

    const decodedAuthor = decodeURIComponent(params.author);

    const authorData = authors.find(
      (author: AuthorData) => author.slug === decodedAuthor
    );

    if (!authorData) {
      notFound();
    }

    return (
      <main className="max-w-[95rem] w-full mx-auto px-4 md:pt-8 sm:pt-4 xs:pt-2 lg:pb-4 md:pb-4 sm:pb-2 xs:pb-2">
        <div className="text-center md:text-left">
          <PostNavigation href="/authors">Author</PostNavigation>
        </div>
        
        <div className="grid md:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12 mt-8 md:items-start">
          <AnimatedSidebar authorData={authorData} />
          <AnimatedContent authorData={authorData} />
        </div>

        <section className="mt-16 md:mt-24">
          <h2 className="text-blog-subheading pt-12 pb-8 md:pb-12 text-center md:text-left">
            Articles by {authorData.author}
          </h2>
          <AnimatedAuthorArticles articles={authorData.articles} />
        </section>
      </main>
    );
  } catch (error) {
    console.error("Error fetching author details:", error);
    return <p>Error fetching author details</p>;
  }
}

