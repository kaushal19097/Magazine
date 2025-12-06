"use client";

import Link from "next/link";
import menuLinks from "@/data/menu";
import SocialSharing from "./SocialSharing";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "./ui/sheet";
import { motion } from "framer-motion";
import { headerAnimation, fadeInLeft, fadeInRight, staggerItem } from "@/lib/animations";
import Image from "next/image";

export default function Header() {
  return (
    <motion.header 
      className="sticky top-0 z-50 bg-white flex flex-col justify-center w-full mx-auto p-2 rounded-t-[20px] rounded-b-[20px]"
      initial="hidden"
      animate="visible"
      variants={headerAnimation}
    >
      <div className="flex">
        <motion.div className="flex flex-1" variants={fadeInLeft}>
          <Link href="/" aria-label="Return to homepage">
            <Image
              className="rounded-[20px] object-cover"
              src="/logos/magazine.jpg"
              alt="logo"
              width={60}
              height={60}
              priority
              sizes="60px"
            />
          </Link>
        </motion.div>
        <Sheet>
          <SheetTrigger aria-labelledby="button-label">
            <span id="button-label" hidden>
              Menu
            </span>
            <svg
              aria-hidden="true"
              className="md:hidden"
              width="25"
              height="16"
              viewBox="0 0 25 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="25" height="4" fill="black" />
              <rect y="6" width="25" height="4" fill="black" />
              <rect y="12" width="25" height="4" fill="black" />
            </svg>
          </SheetTrigger>
          <SheetContent
            side="top"
            className="w-full pt-14"
            aria-label="Menu Toggle"
          >
            <nav
              className="flex flex-col flex-1 justify-end gap-6"
              aria-labelledby="mobile-nav"
            >
              {menuLinks.map((menuItem, index) => (
                <SheetClose key={index} asChild>
                  <Link href={menuItem.href}>
                    {menuItem.label}
                  </Link>
                </SheetClose>
              ))}
              <svg
                width="15"
                height="1"
                viewBox="0 0 15 1"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="15" height="1" fill="black" />
              </svg>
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
                ]}
              />
            </nav>
          </SheetContent>
        </Sheet>
        <motion.nav
          className="flex-1 items-center justify-end gap-6 hidden md:flex"
          aria-labelledby="desktop-nav"
          variants={fadeInRight}
        >
          {menuLinks.map((menuItem, index) => (
            <motion.div key={index} variants={staggerItem}>
              <Link href={menuItem.href}>{menuItem.label}</Link>
            </motion.div>
          ))}
          <svg
            width="15"
            height="1"
            viewBox="0 0 15 1"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="15" height="1" fill="black" />
          </svg>
          <motion.div variants={staggerItem}>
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
                {
                  href: "#",
                  ariaLabel: "Visit our RSS feed",
                  src: "/icons/ri_rss-fill.svg",
                  alt: "RSS feed logo",
                },
              ]}
            />
          </motion.div>
        </motion.nav>
      </div>
      <motion.hr 
        className="border-black border-t-0 border mt-4"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      />
    </motion.header>
  );
}
