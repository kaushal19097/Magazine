"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { PodcastType } from "@/app/functions/getPodcasts";

type AnimatedContentProps = {
  podcastData: PodcastType;
};

export default function AnimatedContent({ podcastData }: AnimatedContentProps) {
  return (
    <article className="flex flex-col gap-8 order-2">
      <motion.div
        className="flex flex-col gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.p
          className="uppercase font-semibold"
          variants={staggerItem}
        >
          {podcastData.episode}
        </motion.p>
        <motion.h1
          className="podcast-title"
          variants={staggerItem}
        >
          {podcastData.title}
        </motion.h1>
      </motion.div>

      {podcastData.content.map((podcastItem, index) => (
        <motion.div
          key={index}
          className="flex flex-col gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.p
            className="text-blog-summary"
            variants={staggerItem}
          >
            {podcastItem.summary}
          </motion.p>
          <motion.p
            className="text-base lg:text-lg leading-relaxed text-gray-700 whitespace-pre-line"
            variants={staggerItem}
          >
            {podcastItem.section1}
          </motion.p>
          <motion.div
            className="border-t-2 border-b-2 border-black py-8 lg:py-12 bg-gray-50"
            variants={staggerItem}
          >
            <p className="text-blog-quote mb-4 lg:mb-6 text-gray-900">
              &ldquo;{podcastItem.quote[0]}
            </p>
            <p className="text-base lg:text-lg text-gray-700">
              {podcastItem.quote[1]}
            </p>
          </motion.div>
          <motion.p
            className="text-base lg:text-lg leading-relaxed text-gray-700 whitespace-pre-line"
            variants={staggerItem}
          >
            {podcastItem.section2}
          </motion.p>
        </motion.div>
      ))}
    </article>
  );
}

