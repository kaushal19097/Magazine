"use client";

import { useArticleContext } from "@/hooks/useArticleContext";
import Link from "next/link";
import { Button } from "../ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, articleListAnimation, articleItemAnimation, cardAnimation, hoverScale } from "@/lib/animations";
import Image from "next/image";

export default function Articles() {
  const { data } = useArticleContext();
  const [selectedLabel, setSelectedLabel] = useState("All");

  const labels: string[] = [
    "All",
    ...new Set(
      data.flatMap((article) => article.articles.map((item) => item.label))
    ),
  ];

  const filteredArticles = data.flatMap((article) =>
    article.articles
      .filter((item) =>
        selectedLabel === "All" ? true : selectedLabel === item.label
      )
      .map((item) => ({
        ...item,
        author: article.author,
      }))
  );

  return (
    <motion.div 
      className="max-w-[95rem] w-full mx-auto"
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
    >
      <motion.div 
        className="flex flex-wrap justify-between items-center gap-2 md:gap-0 my-6"
        variants={fadeInUp}
      >
        <p className="font-semibold uppercase">Categories</p>
        {data && (
          <motion.div 
            className="flex flex-wrap gap-2"
            variants={fadeInUp}
          >
            {labels.map((label, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  className={`px-3 py-2 bg-white text-black hover:bg-black hover:text-white border border-black rounded-full ${
                    label === selectedLabel
                      ? "bg-black text-white"
                      : "border-black"
                  }`}
                  onClick={() => setSelectedLabel(label)}
                >
                  {label}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.div>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-black border-collapse mb-48"
        variants={articleListAnimation}
        initial="hidden"
        animate="visible"
      >
        {filteredArticles.map((articleData, index) => (
          <motion.article 
            className="border border-black p-8" 
            key={index}
            variants={cardAnimation}
            whileHover="hover"
          >
            <div className="flex items-center justify-between">
              <time dateTime={articleData.date}>{articleData.date}</time>
              <span className="px-3 py-2 border border-black rounded-full">
                <p className="uppercase">{articleData.label}</p>
              </span>
            </div>
            <motion.div
              variants={hoverScale}
              initial="rest"
              whileHover="hover"
            >
              <Link href={`magazine/${articleData.slug}`}>
                <Image
                  className="w-full my-8 transition"
                  src={articleData.img}
                  alt={articleData.imgAlt}
                  width={800}
                  height={600}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                />
              </Link>
            </motion.div>
            <h2 className="heading3-title mb-3">
              <Link href={`/magazine/${articleData.slug}`}>
                {articleData.title}
              </Link>
            </h2>
            <p className="mt-3 mb-12">{articleData.description}</p>
            <div className="flex flex-wrap gap-4">
              <span className="flex">
                <p className="font-semibold pr-2">Text</p>
                <p>{articleData.author}</p>
              </span>
              <span className="flex">
                <p className="font-semibold pr-2">Duration</p>
                <p>{articleData.read}</p>
              </span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.div>
  );
}
