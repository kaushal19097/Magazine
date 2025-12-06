import { ArticleType, getArticles } from "@/app/functions/getArticles";
import PostNavigation from "@/components/PostNavigation";
import Subheading from "@/components/Subheading";
import AnimatedSidebar from "./AnimatedSidebar";
import AnimatedContent from "./AnimatedContent";
import AnimatedLatestArticles from "./AnimatedLatestArticles";
import type { Metadata } from "next";
import { generateMetadata as genMetadata } from "@/lib/metadata";
import { ArticleSchema, BreadcrumbSchema } from "@/lib/structured-data";
import { BASE_URL } from "@/lib/constants";

export async function generateMetadata({
  params,
}: {
  params: { title: string };
}): Promise<Metadata> {
  const articles: ArticleType[] = await getArticles();

  const articleData = articles.find((article) =>
    article.articles.find((articleItem) => articleItem.slug === params.title)
  );

  if (!articleData) {
    return genMetadata({
      title: "Article not found",
      description: "The article you're looking for does not exist.",
      url: `/magazine/${params.title}`,
    });
  }

  const matchingArticle = articleData.articles.find(
    (articleItem) => articleItem.slug === params.title
  );

  if (!matchingArticle) {
    return genMetadata({
      title: "Article not found",
      description: "The article you're looking for does not exist.",
      url: `/magazine/${params.title}`,
    });
  }

  const articleImage = matchingArticle.img || "/logos/magazine.jpg";
  const articleDescription = matchingArticle.description || `Read ${matchingArticle.title} by ${articleData.author} on Magazine.`;

  return genMetadata({
    title: matchingArticle.title,
    description: articleDescription,
    url: `/magazine/${params.title}`,
    image: articleImage,
    imageAlt: matchingArticle.imgAlt || matchingArticle.title,
    type: "article",
    publishedTime: matchingArticle.date,
    authors: [articleData.author],
    keywords: [matchingArticle.label, articleData.author, "magazine", "article", "Berlin", "culture"],
  });
}

export default async function ArticleDetails({
  params,
}: {
  params: { title: string };
}) {
  try {
    const articles: ArticleType[] = await getArticles();

    const articleData = articles.find((article) =>
      article.articles.find((articleItem) => articleItem.slug === params.title)
    );

    if (!articleData) {
      return <p>Article not found</p>;
    }

    const matchingArticle = articleData.articles.find(
      (articleItem) => articleItem.slug === params.title
    );

    const latestArticles = articles
      .flatMap((articleData) => articleData.articles)
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return dateB - dateA;
      })
      .slice(0, 3);

    if (!matchingArticle) {
      return (
        <main className="max-w-[95rem] w-full mx-auto px-4 sm:pt-4 xs:pt-2 lg:pb-4 md:pb-4 sm:pb-2 xs:pb-2">
          <p>Article not found</p>;
        </main>
      );
    }

    const articleImage = matchingArticle.img || "/logos/magazine.jpg";
    const articleUrl = `${BASE_URL}magazine/${params.title}`;
    const fullImageUrl = articleImage.startsWith("http") ? articleImage : `${BASE_URL}${articleImage.replace(/^\//, "")}`;

    return (
      <>
        <ArticleSchema
          title={matchingArticle.title}
          description={matchingArticle.description || `Read ${matchingArticle.title} by ${articleData.author} on Magazine.`}
          image={fullImageUrl}
          author={articleData.author}
          datePublished={matchingArticle.date}
          url={articleUrl}
        />
        <BreadcrumbSchema
          items={[
            { name: "Home", url: BASE_URL },
            { name: "Magazine", url: `${BASE_URL}magazine` },
            { name: matchingArticle.title, url: articleUrl },
          ]}
        />
      <main className="max-w-[95rem] w-full mx-auto px-4 md:pt-8 sm:pt-4 xs:pt-2 lg:pb-4 md:pb-4 sm:pb-2 xs:pb-2">
        <PostNavigation href="/magazine">Magazine</PostNavigation>
        
        <div className="flex flex-col md:grid md:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12 mt-8 md:items-start">
          <AnimatedSidebar
            matchingArticle={matchingArticle}
            articleData={articleData}
          />
          <AnimatedContent
            matchingArticle={matchingArticle}
            articleData={articleData}
          />
        </div>

        <section className="mt-16 md:mt-24">
          <Subheading
            className="text-subheading mb-8"
            url="/magazine"
            linkText="See all"
          >
            Latest Posts
          </Subheading>
          <AnimatedLatestArticles
            latestArticles={latestArticles}
            articleData={articleData}
          />
        </section>
      </main>
      </>
    );
  } catch (error) {
    console.error("Error fetching article details:", error);
    return <p>Error fetching article details</p>;
  }
}
