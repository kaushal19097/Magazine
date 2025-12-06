"use client";

import { motion } from "framer-motion";
import { imageReveal, fadeInUp } from "@/lib/animations";
import Image from "next/image";
import ArticleContent from "./ArticleContent";
import { ArticleType } from "@/app/functions/getArticles";

type AnimatedSidebarProps = {
  matchingArticle: ArticleType["articles"][0];
  articleData: ArticleType;
};

export default function AnimatedSidebar({
  matchingArticle,
  articleData,
}: AnimatedSidebarProps) {
  return (
    <aside className="w-full lg:w-auto order-1 lg:sticky lg:top-8 lg:self-start">
      <div className="flex flex-col gap-6">
        <motion.div
          className="relative w-full aspect-[4/3] lg:aspect-square overflow-hidden rounded-lg shadow-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={imageReveal}
        >
          <Image
            src={matchingArticle.content[0]?.img || matchingArticle.img}
            alt={matchingArticle.imgAlt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <ArticleContent
            matchingArticle={matchingArticle}
            articleData={articleData}
            showOnlyAuthorInfo={true}
          />
        </motion.div>
      </div>
    </aside>
  );
}

