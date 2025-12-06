"use client";

import { useArticleContext } from "@/hooks/useArticleContext";
import { motion } from "framer-motion";
import { fadeInUp, fadeInLeft, fadeInRight, imageReveal, staggerContainer, staggerItem } from "@/lib/animations";

export default function Hero() {
  const { data } = useArticleContext();

  console.log(data);

  return (
    <motion.section 
      className="flex flex-col gap-12 py-10 max-w-[95rem] w-full mx-auto"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div className="" variants={fadeInLeft}>
          <h2 className="text-subtitle">Don&apos;t close your eyes</h2>
        </motion.div>
        <motion.div className="" variants={fadeInRight}>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
            dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu
            felis bibendum ut. Porttitor leo a diam.
          </p>
          <motion.div 
            className="flex"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p variants={staggerItem}>Text Jakob Gronberg</motion.p>
            <motion.p variants={staggerItem}>Text Jakob Gronberg</motion.p>
            <motion.p variants={staggerItem}>Text Jakob Gronberg</motion.p>
          </motion.div>
        </motion.div>
      </div>
      <motion.div variants={imageReveal}>
        <img
          className="w-full object-cover"
          src="/images/homepage/dimitar-belchev-fRBpWLAcWIY-unsplash 1.jpg"
          alt="An abstract painting of three faces"
        />
      </motion.div>
    </motion.section>
  );
}
