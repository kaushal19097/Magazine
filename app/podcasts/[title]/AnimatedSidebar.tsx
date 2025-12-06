"use client";

import { motion } from "framer-motion";
import { imageReveal, fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import Image from "next/image";
import SocialSharing from "@/components/SocialSharing";
import { PodcastType } from "@/app/functions/getPodcasts";

type AnimatedSidebarProps = {
  podcastData: PodcastType;
};

export default function AnimatedSidebar({ podcastData }: AnimatedSidebarProps) {
  return (
    <aside className="order-1 lg:sticky lg:top-8 lg:self-start">
      <div className="flex flex-col gap-6">
        <motion.div
          className="relative w-full aspect-[4/3] lg:aspect-square overflow-hidden rounded-lg shadow-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={imageReveal}
        >
          <Image
            src={podcastData.img}
            alt={podcastData.imgAlt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </motion.div>

        <motion.div
          className="flex flex-col gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div
            className="flex justify-between pb-6 border-b border-black"
            variants={staggerItem}
          >
            <p className="text-xl font-semibold">Listen On</p>
            <SocialSharing
              links={[
                {
                  href: "#",
                  ariaLabel: "Visit our Spotify page",
                  src: "/icons/ri_spotify-fill.svg",
                  alt: "Spotify logo",
                },
                {
                  href: "#",
                  ariaLabel: "Visit our Apple page",
                  src: "/icons/ri_apple-fill.svg",
                  alt: "Apple logo",
                },
                {
                  href: "#",
                  ariaLabel: "Visit our Soundcloud page",
                  src: "/icons/ri_soundcloud-line.svg",
                  alt: "Soundcloud logo",
                },
              ]}
            />
          </motion.div>
          <motion.div
            className="flex flex-col gap-4 pt-2"
            variants={staggerItem}
          >
            <div className="flex flex-wrap justify-between">
              <p className="font-semibold">Date</p>
              <time dateTime={podcastData.date}>{podcastData.date}</time>
            </div>
            <div className="flex flex-wrap justify-between">
              <p className="font-semibold">Duration</p>
              <p>{podcastData.duration}</p>
            </div>
            <div className="flex flex-wrap justify-between">
              <p className="flex font-semibold">Share</p>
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
          </motion.div>
        </motion.div>
      </div>
    </aside>
  );
}

