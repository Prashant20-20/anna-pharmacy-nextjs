"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-gray-700 text-white py-24 px-6">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold"
      >
        About Us
      </motion.h1>
    </section>
  );
}