"use client";

import { ArticleType, getArticles } from "@/app/functions/getArticles";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { articleListAnimation, cardAnimation, hoverScale } from "@/lib/animations";
import { useEffect, useState } from "react";

export default function Authors() {
  const [data, setData] = useState<ArticleType[]>([]);

  useEffect(() => {
    getArticles().then(setData);
  }, []);

  return (
    <motion.section 
      className="grid grid-cols-1 lg:grid-cols-2 mb-48 max-w-[95rem] w-full mx-auto border border-black border-collapse"
      variants={articleListAnimation}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {data.map((article) => (
        <motion.article
          className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 md:gap-12 p-4 md:p-8 border border-black"
          key={article.id}
          variants={cardAnimation}
          whileHover="hover"
        >
          <motion.div
            variants={hoverScale}
            initial="rest"
            whileHover="hover"
          >
            <Link href={`authors/${article.slug}`}>
              <Image
                className="w-[9.375rem] h-[9.375rem] object-cover rounded-full transition"
                src={article.avatar}
                alt={article.imgAlt}
                width={150}
                height={150}
                sizes="150px"
                loading="lazy"
              />
            </Link>
          </motion.div>
          <article>
            <p className="heading3-title mb-4">
              <Link href={`/authors/${article.slug}`}>{article.author}</Link>
            </p>
            <div className="flex gap-8">
              <span className="flex">
                <p className="font-semibold pr-2">Job</p>
                <p className="">{article.job}</p>
              </span>
              <span className="flex">
                <p className="font-semibold pr-2">City</p>
                <p className="">{article.city}</p>
              </span>
            </div>
          </article>
        </motion.article>
      ))}
    </motion.section>
  );
}
