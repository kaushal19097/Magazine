"use client";

import { useArticleContext } from "@/hooks/useArticleContext";
import Sidebar from "../Sidebar";
import { Separator } from "@radix-ui/react-separator";
import Link from "next/link";
import Loading from "./loading";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, imageReveal, articleListAnimation, articleItemAnimation, cardAnimation, hoverScale } from "@/lib/animations";

export default function LatestArticles() {
  const { data } = useArticleContext();

  if (data.length > 0 && data[0].articles.length > 0) {
    const allArticles = data[0].articles.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return dateB - dateA;
    });

    const latestArticle = allArticles[0];

    const remainingArticles = allArticles.slice(1);

    return (
      <>
        <motion.div 
          className="flex flex-col lg:flex-row gap-6 lg:gap-12 xl:gap-24 mt-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={articleListAnimation}
        >
          <div className="lg:w-3/4">
            {remainingArticles.map((article, index) => (
              <motion.article 
                key={article.title}
                variants={articleItemAnimation}
              >
                <div className="flex flex-col md:grid md:grid-cols-[0fr_1fr] lg:grid-cols-[0fr_1fr] gap-6 sm:gap-12">
                  <motion.div
                    variants={hoverScale}
                    initial="rest"
                    whileHover="hover"
                    className="w-full md:w-auto"
                  >
                    <Link href={`magazine/${article.slug}`} className="h-60 w-full md:w-60 md:h-60 block">
                      <Image
                        className="w-full h-full object-cover transition rounded-[20px]"
                        src={article.img}
                        alt={article.imgAlt}
                        width={240}
                        height={240}
                        sizes="(max-width: 768px) 100vw, 240px"
                        loading="lazy"
                      />
                    </Link>
                  </motion.div>
                  <div className="flex flex-col md:flex-col lg:flex-col lg:justify-between">
                    <div className="mb-4 md:mb-0">
                      <h3 className="heading3-title mb-3">
                        <Link href={`/magazine/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h3>
                      <p className="md:mb-0 lg:mb-0">{article.description}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 mt-4 md:mt-4 lg:mt-0 justify-center md:justify-between items-center">
                      <div className="flex flex-row justify-between sm:flex-row gap-2 sm:gap-6 here">
                        <span className="flex flex-wrap">
                          <p className="font-semibold pr-2">Text</p>
                          <p>{data[0].author}</p>
                        </span>
                        <span className="flex flex-wrap">
                          <p className="font-semibold pr-2">Date</p>
                          <time dateTime={article.date}>{article.date}</time>
                        </span>
                        <span className="flex flex-wrap">
                          <p className="font-semibold pr-2">Read</p>
                          <p>{article.read}</p>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {index < remainingArticles.length - 1 && (
                  <Separator className="border border-black my-6" />
                )}
              </motion.article>
            ))}
          </div>
          <motion.div 
            className="lg:w-1/4"
            variants={fadeInUp}
          >
            <Sidebar />
          </motion.div>
        </motion.div>
      </>
    );
  } else {
    return <Loading />;
  }
}
