"use client";

import { Input } from "@/components/ui/input";
import { Button } from "./ui/button";
import Link from "next/link";
import FooterSocialLinks from "./FooterSocialsLinks";
import NewsletterSignUp from "./NewsletterSignUp";
import { motion } from "framer-motion";
import { footerAnimation, fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Footer() {
  return (
    <motion.footer 
      className="bg-black overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={footerAnimation}
    >
      <div className="max-w-[95rem] mx-auto px-6">
        <motion.div 
          className="py-8 xl:py-[128px] grid grid-cols-1 2xl:grid-cols-2 gap-2 md:gap-12 xl:gap-32 items-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 
            className="uppercase text-footer-title"
            variants={fadeInUp}
          >
            Design news to your inbox
          </motion.h2>
          <motion.div 
            className="flex flex-wrap lg:justify-end gap-3"
            variants={fadeInUp}
          >
            <NewsletterSignUp
              formClassName="flex flex-col gap-4 max-w-[28rem] w-full"
              formFieldsClassName="flex flex-wrap gap-3"
              inputClassName=""
              buttonClassName="bg-white text-black hover:text-white"
            />
          </motion.div>
        </motion.div>
        <motion.div 
          className="flex flex-col md:flex-row flex-wrap lg:justify-between gap-6 w-full"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="flex flex-col md:flex-row justify-center md:justify-between items-center md:items-start gap-6 md:gap-12 lg:gap-16 w-full max-w-[63.125rem] mx-auto"
            variants={staggerContainer}
          >
            <motion.nav 
              className="flex flex-1 justify-center md:justify-start" 
              aria-label="left-footer-links"
              variants={staggerItem}
            >
              <ul className="text-white space-y-3 text-center md:text-left">
                <motion.li variants={staggerItem}>
                  <Link href="#">Art</Link>
                </motion.li>
                <motion.li variants={staggerItem}>
                  <Link href="#">Design</Link>
                </motion.li>
                <motion.li variants={staggerItem}>
                  <Link href="#">Architecture</Link>
                </motion.li>
              </ul>
            </motion.nav>
            <motion.nav 
              className="flex flex-1 justify-center md:justify-center" 
              aria-label="middle-footer-links"
              variants={staggerItem}
            >
              <ul className="text-white space-y-3 text-center">
                <motion.li variants={staggerItem}>
                  <Link href="/magazine">Magazine</Link>
                </motion.li>
                <motion.li variants={staggerItem}>
                  <Link href="/podcasts">Podcast</Link>
                </motion.li>
                <motion.li variants={staggerItem}>
                  <Link href="/authors">Authors</Link>
                </motion.li>
              </ul>
            </motion.nav>
            <motion.nav 
              className="flex flex-1 justify-center md:justify-end" 
              aria-label="right-footer-links"
              variants={staggerItem}
            >
              <ul className="text-white space-y-3 text-center md:text-right">
                <motion.li variants={staggerItem}>
                  <a href="#">Styleguide</a>
                </motion.li>
                <motion.li variants={staggerItem}>
                  <a href="#">Licensing</a>
                </motion.li>
                <motion.li variants={staggerItem}>
                  <a href="#">Changelog</a>
                </motion.li>
              </ul>
            </motion.nav>
          </motion.div>
        </motion.div>
        <motion.div 
          className="flex flex-wrap flex-col md:flex-row justify-between gap-6 py-3 lg:pt-[6rem] lg:pb-[4.0625rem] w-full"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp}>
            <FooterSocialLinks />
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
