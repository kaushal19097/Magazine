"use client";

import { motion } from "framer-motion";
import { imageReveal, fadeInUp } from "@/lib/animations";
import Image from "next/image";
import SocialSharing from "@/components/SocialSharing";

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

type AnimatedSidebarProps = {
  authorData: AuthorData;
};

export default function AnimatedSidebar({ authorData }: AnimatedSidebarProps) {
  return (
    <aside className="order-1 md:sticky md:top-8 md:self-start">
      <div className="flex flex-col gap-6 items-center md:items-start text-center md:text-left">
        <motion.div
          className="relative w-full max-w-xs aspect-square overflow-hidden rounded-lg shadow-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={imageReveal}
        >
          <Image
            src={authorData.avatar}
            alt={authorData.imgAlt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </motion.div>

        <motion.h1
          className="text-subheading md:hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          {authorData.author}
        </motion.h1>

        <motion.div
          className="flex justify-between w-full pt-4 border-t border-black"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <p className="uppercase font-semibold text-lg">Follow</p>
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
        </motion.div>
      </div>
    </aside>
  );
}

