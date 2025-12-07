"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { articleListAnimation, cardAnimation, hoverScale } from "@/lib/animations";
import { useEffect, useState } from "react";
import { getPodcasts, PodcastType } from "@/app/functions/getPodcasts";

export default function LatestPodcasts() {
  const [data, setData] = useState<PodcastType[]>([]);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    getPodcasts().then(setData).catch(console.error);
  }, []);

  return (
    <motion.section 
      className="grid grid-cols-1 md:grid-cols-3  xl:grid-cols-3 max-w-[95rem] w-full mx-auto border border-black border-collapse"
      variants={articleListAnimation}
      initial={isMobile ? "visible" : "hidden"}
      animate={isMobile ? "visible" : undefined}
      whileInView={isMobile ? undefined : "visible"}
      viewport={isMobile ? undefined : { once: true, amount: 0.1, margin: "-50px" }}
    >
      {data
        .map((podcast) => (
          <motion.article 
            className="border border-black p-4 md:p-12 " 
            key={podcast.id}
            variants={cardAnimation}
            initial={isMobile ? "visible" : "hidden"}
            animate={isMobile ? "visible" : undefined}
            whileInView={isMobile ? undefined : "visible"}
            viewport={isMobile ? undefined : { once: true, amount: 0.1, margin: "-50px" }}
            whileHover="hover"
          >
            <motion.div
              variants={hoverScale}
              initial="rest"
              whileHover="hover"
            >
              <Link href={`/podcasts/${podcast.slug}`}>
                <Image
                  className="transition rounded-[20px]"
                  src={podcast.img}
                  alt={podcast.imgAlt}
                  width={920}
                  height={920}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 307px"
                  loading="lazy"
                />
              </Link>
            </motion.div>
            <h2 className="heading3-title mt-8 mb-12">
              <Link href={`/podcasts/${podcast.slug}`}>{podcast.title}</Link>
            </h2>
            <div className="flex flex-wrap gap-4">
              <span className="flex">
                <p className="font-semibold pr-2">Date</p>
                <time dateTime={podcast.date}>{podcast.date}</time>
              </span>
              <span className="flex">
                <p className="font-semibold pr-2">Duration</p>
                <p>{podcast.duration}</p>
              </span>
            </div>
          </motion.article>
        ))
        .slice(0, 3)}
    </motion.section>
  );
}
