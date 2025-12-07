"use client";

import { motion } from "framer-motion";
import { fadeInUp, articleListAnimation, cardAnimation } from "@/lib/animations";
import Link from "next/link";
import Image from "next/image";

type ArticleData = {
  title: string;
  img: string;
  date: string;
  read: string;
  label: string;
  slug: string;
};

type AnimatedAuthorArticlesProps = {
  articles: ArticleData[];
};

export default function AnimatedAuthorArticles({
  articles,
}: AnimatedAuthorArticlesProps) {
  return (
    <motion.div
      className="grid md:grid-cols-2 md:border border-black border-collapse"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={articleListAnimation}
    >
      {articles.map((article, index) => (
        <motion.article
          className="flex items-center gap-2 md:gap-12 p-2 md:p-8  border border-black"
          key={index}
          variants={cardAnimation}
          whileHover="hover"
        >
          <Link href={`/magazine/${article.slug}`}>
            <motion.div
              className="relative h-[9.375rem] w-[9.375rem] overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                className="object-cover"
                src={article.img}
                alt={article.title}
                fill
                sizes="150px"
                loading="lazy"
              />
            </motion.div>
          </Link>
          <div>
            <p className="heading3-title pb-4">
              <Link
                href={`/magazine/${article.slug}`}
                className="hover:underline"
              >
                {article.title}
              </Link>
            </p>
            <div className="grid">
              <span className="flex">
                <p className="font-semibold pr-2">Date</p>
                <time dateTime={article.date}>{article.date}</time>
              </span>
              <span className="flex">
                <p className="font-semibold pr-2">City</p>
                <p className="">{article.label}</p>
              </span>
            </div>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}

