"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import Image from "next/image";
import SocialSharing from "@/components/SocialSharing";
import { ArticleType } from "@/app/functions/getArticles";

type ArticleContentProps = {
  matchingArticle: ArticleType["articles"][0];
  articleData: ArticleType;
  showOnlyAuthorInfo?: boolean;
  showOnlyContent?: boolean;
};

export default function ArticleContent({
  matchingArticle,
  articleData,
  showOnlyAuthorInfo = false,
  showOnlyContent = false,
}: ArticleContentProps) {
  if (showOnlyAuthorInfo) {
    return (
      <motion.div
        className="flex flex-row gap-6 justify-around"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        <div className="flex flex-col gap-4 items-start">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 flex-shrink-0">
            <Image
              src={articleData.avatar}
              alt={articleData.imgAlt}
              fill
              className="rounded-full object-cover"
              sizes="112px"
                loading="lazy"
            />
          </div>
          <div>
            <p className="text-xl lg:text-2xl font-semibold mb-2">
              {articleData.author}
            </p>
            <p className="text-sm text-gray-600">Author</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-4 border-t border-gray-200">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold text-gray-600">Published</p>
            <time
              dateTime={matchingArticle.date}
              className="text-base"
            >
              {matchingArticle.date}
            </time>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold text-gray-600">Reading Time</p>
            <p className="text-base">{matchingArticle.read}</p>
          </div>
          <div className="flex flex-col gap-3 pt-2">
            <p className="text-sm font-semibold text-gray-600">Share</p>
            <SocialSharing
              links={[
                {
                  href: "#",
                  ariaLabel: "Visit our Instagram page",
                  src: "/icons/ri_instagram-line.svg",
                  alt: "Instagram logo",
                },
                {
                  href: "#",
                  ariaLabel: "Visit our Twitter page",
                  src: "/icons/ri_twitter-fill.svg",
                  alt: "Twitter logo",
                },
                {
                  href: "#",
                  ariaLabel: "Visit our YouTube page",
                  src: "/icons/ri_youtube-fill.svg",
                  alt: "YouTube logo",
                },
              ]}
            />
          </div>
        </div>
      </motion.div>
    );
  }

  if (showOnlyContent) {
    return (
      <motion.article
        className="flex-1 prose prose-lg max-w-none"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.div variants={staggerItem}>
          <p className="text-xl lg:text-2xl font-medium leading-relaxed text-gray-900 mb-8">
            {matchingArticle.content[0]?.summary}
          </p>
        </motion.div>

        <motion.div variants={staggerItem}>
          <p className="text-base lg:text-lg leading-relaxed text-gray-700 mb-8 whitespace-pre-line">
            {matchingArticle.content[1]?.section1}
          </p>
        </motion.div>

        {matchingArticle.content[2]?.quote && (
          <motion.div
            className="border-t-2 border-b-2 border-black my-8 lg:my-12 py-8 lg:py-12 bg-gray-50"
            variants={staggerItem}
          >
            <p className="text-blog-quote mb-4 lg:mb-6 text-gray-900">
              &ldquo;{matchingArticle.content[2].quote[0]}
            </p>
            <p className="text-base lg:text-lg text-gray-700">
              {matchingArticle.content[2].quote[1]}
            </p>
          </motion.div>
        )}

        <motion.div variants={staggerItem}>
          <p className="text-xl lg:text-2xl font-medium leading-relaxed text-gray-900 mb-6">
            {matchingArticle.content[3]?.summary2}
          </p>
        </motion.div>

        <motion.div variants={staggerItem}>
          <p className="text-base lg:text-lg leading-relaxed text-gray-700 whitespace-pre-line">
            {matchingArticle.content[4]?.section2}
          </p>
        </motion.div>
      </motion.article>
    );
  }

  return (
    <motion.article
      className="flex flex-col lg:flex-row gap-8 lg:gap-16 max-w-[75rem] w-full mx-auto"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
    >
      <motion.aside
        className="lg:w-80 flex-shrink-0"
        variants={fadeInUp}
      >
        <div className="lg:sticky lg:top-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 items-start">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 flex-shrink-0">
              <Image
                src={articleData.avatar}
                alt={articleData.imgAlt}
                fill
                className="rounded-full object-cover"
                sizes="112px"
                loading="lazy"
              />
            </div>
            <div>
              <p className="text-xl lg:text-2xl font-semibold mb-2">
                {articleData.author}
              </p>
              <p className="text-sm text-gray-600">Author</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-4 border-t border-gray-200">
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-gray-600">Published</p>
              <time
                dateTime={matchingArticle.date}
                className="text-base"
              >
                {matchingArticle.date}
              </time>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-gray-600">Reading Time</p>
              <p className="text-base">{matchingArticle.read}</p>
            </div>
            <div className="flex flex-col gap-3 pt-2">
              <p className="text-sm font-semibold text-gray-600">Share</p>
              <SocialSharing
                links={[
                  {
                    href: "#",
                    ariaLabel: "Visit our Instagram page",
                    src: "/icons/ri_instagram-line.svg",
                    alt: "Instagram logo",
                  },
                  {
                    href: "#",
                    ariaLabel: "Visit our Twitter page",
                    src: "/icons/ri_twitter-fill.svg",
                    alt: "Twitter logo",
                  },
                  {
                    href: "#",
                    ariaLabel: "Visit our YouTube page",
                    src: "/icons/ri_youtube-fill.svg",
                    alt: "YouTube logo",
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </motion.aside>

      <motion.div
        className="flex-1 prose prose-lg max-w-none"
        variants={staggerContainer}
      >
        <motion.div variants={staggerItem}>
          <p className="text-xl lg:text-2xl font-medium leading-relaxed text-gray-900 mb-8">
            {matchingArticle.content[0]?.summary}
          </p>
        </motion.div>

        <motion.div variants={staggerItem}>
          <p className="text-base lg:text-lg leading-relaxed text-gray-700 mb-8 whitespace-pre-line">
            {matchingArticle.content[1]?.section1}
          </p>
        </motion.div>

        {matchingArticle.content[2]?.quote && (
          <motion.div
            className="border-t-2 border-b-2 border-black my-8 lg:my-12 py-8 lg:py-12 bg-gray-50"
            variants={staggerItem}
          >
            <p className="text-blog-quote mb-4 lg:mb-6 text-gray-900">
              &ldquo;{matchingArticle.content[2].quote[0]}
            </p>
            <p className="text-base lg:text-lg text-gray-700">
              {matchingArticle.content[2].quote[1]}
            </p>
          </motion.div>
        )}

        <motion.div variants={staggerItem}>
          <p className="text-xl lg:text-2xl font-medium leading-relaxed text-gray-900 mb-6">
            {matchingArticle.content[3]?.summary2}
          </p>
        </motion.div>

        <motion.div variants={staggerItem}>
          <p className="text-base lg:text-lg leading-relaxed text-gray-700 whitespace-pre-line">
            {matchingArticle.content[4]?.section2}
          </p>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

