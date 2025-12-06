"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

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
  articles: any[];
};

type AnimatedContentProps = {
  authorData: AuthorData;
};

export default function AnimatedContent({ authorData }: AnimatedContentProps) {
  return (
    <article className="flex flex-col gap-8 order-2 text-center md:text-left">
      <motion.div
        className="flex flex-col gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.h1
          className="text-subheading hidden md:block"
          variants={staggerItem}
        >
          {authorData.author}
        </motion.h1>
        
        <motion.div
          className="hidden md:flex flex-col gap-2"
          variants={staggerItem}
        >
          {authorData.job && (
            <p className="text-lg font-semibold">{authorData.job}</p>
          )}
          {authorData.city && (
            <p className="text-base text-gray-600">{authorData.city}</p>
          )}
        </motion.div>
        
        {authorData.biography && (
          <motion.p
            className="text-blog-summary"
            variants={staggerItem}
          >
            {authorData.biography.summary}
          </motion.p>
        )}
      </motion.div>
      {authorData.biography && (
        <motion.p
          className="text-base lg:text-lg leading-relaxed text-gray-700 whitespace-pre-line"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          {authorData.biography.body}
        </motion.p>
      )}
    </article>
  );
}

