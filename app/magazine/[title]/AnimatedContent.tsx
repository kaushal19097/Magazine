"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import ArticleContent from "./ArticleContent";
import { ArticleType } from "@/app/functions/getArticles";

type AnimatedContentProps = {
  matchingArticle: ArticleType["articles"][0];
  articleData: ArticleType;
};

export default function AnimatedContent({
  matchingArticle,
  articleData,
}: AnimatedContentProps) {
  return (
    <div className="flex flex-col gap-8 order-2">
      <motion.div
        className="flex flex-col gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.div
          className="flex items-center gap-3"
          variants={staggerItem}
        >
          <span className="px-3 py-1.5 border border-black rounded-full text-sm uppercase font-medium">
            {matchingArticle.label}
          </span>
          <time
            dateTime={matchingArticle.date}
            className="text-sm text-gray-600"
          >
            {matchingArticle.date}
          </time>
        </motion.div>

        <motion.h1
          className="text-subtitle leading-tight"
          variants={staggerItem}
        >
          {matchingArticle.title}
        </motion.h1>

        <motion.p
          className="text-lg text-gray-700 leading-relaxed"
          variants={staggerItem}
        >
          {matchingArticle.description}
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center gap-4 pt-2 border-t border-gray-200"
          variants={staggerItem}
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">Text</span>
            <span className="text-sm">{articleData.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">Read</span>
            <span className="text-sm">{matchingArticle.read}</span>
          </div>
        </motion.div>
      </motion.div>

      <ArticleContent
        matchingArticle={matchingArticle}
        articleData={articleData}
        showOnlyContent={true}
      />
    </div>
  );
}

