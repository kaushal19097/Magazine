"use client";

import { motion } from "framer-motion";
import { fadeInUp, articleListAnimation, cardAnimation } from "@/lib/animations";
import Link from "next/link";
import Image from "next/image";
import { ArticleType } from "@/app/functions/getArticles";

type AnimatedLatestArticlesProps = {
  latestArticles: ArticleType["articles"][0][];
  articleData: ArticleType;
};

export default function AnimatedLatestArticles({
  latestArticles,
  articleData,
}: AnimatedLatestArticlesProps) {
  return (
    <motion.section
      className="mt-16 md:mt-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeInUp}
    >
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-black border-collapse mb-12 md:mb-48"
        variants={articleListAnimation}
      >
        {latestArticles.map((latestArticle) => (
          <motion.article
            className="border border-black p-8 hover:bg-gray-50 transition-colors"
            key={latestArticle.slug}
            variants={cardAnimation}
            whileHover="hover"
          >
            <div className="flex items-center justify-between mb-4">
              <time
                dateTime={latestArticle.date}
                className="text-sm text-gray-600"
              >
                {latestArticle.date}
              </time>
              <span className="px-3 py-2 border border-black rounded-full">
                <p className="uppercase text-xs">{latestArticle.label}</p>
              </span>
            </div>
            <Link href={`/magazine/${latestArticle.slug}`}>
              <div className="relative w-full aspect-video mb-6 overflow-hidden">
                <Image
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  src={latestArticle.img}
                  alt={latestArticle.imgAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />
              </div>
            </Link>
            <h2 className="heading3-title mb-3">
              <Link
                href={`/magazine/${latestArticle.slug}`}
                className="hover:underline"
              >
                {latestArticle.title}
              </Link>
            </h2>
            <p className="mt-3 mb-12 text-gray-700 line-clamp-3">
              {latestArticle.description}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-2">
                <span className="font-semibold">Text</span>
                <span>{articleData.author}</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="font-semibold">Duration</span>
                <span>{latestArticle.read}</span>
              </span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  );
}

