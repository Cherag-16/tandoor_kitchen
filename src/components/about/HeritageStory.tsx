"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Sparkles, Wine, HeartHandshake, Quote } from "lucide-react";
import { restaurantInfo } from "@/data/restaurantInfo";
import { imageBlurData } from "@/data/imageBlurData";
import { SectionHeading } from "@/components/common/SectionHeading";

export const HeritageStory: React.FC = () => {
  const highlightIcons = [Flame, Sparkles, Wine, HeartHandshake];

  return (
    <section
      id="story"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-cream-50 overflow-hidden"
    >
      <div className="absolute top-8 -right-12 w-48 h-48 opacity-10 pointer-events-none">
        <Image src="/assets/branding/leaf1.png" alt="" fill sizes="192px" className="object-contain" />
      </div>
      <div className="absolute bottom-8 -left-12 w-48 h-48 opacity-10 pointer-events-none rotate-90">
        <Image src="/assets/branding/leaf2.png" alt="" fill sizes="192px" className="object-contain" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          subtitle="The Clay Oven Legacy"
          title="Flavours Rooted in Ancient Fire & Heritage"
          description="At tandùr, hardwood charcoal glows at 900°F, preserving the art of clay-oven baking, slow dum cooking, and aromatic spice craft."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden border-2 border-terracotta-400/25 shadow-luxury bg-cream-200">
              <Image
                src="/assets/dishes/mains/PMJ05934.webp"
                alt="Slow-simmered Paneer Lababdar served in our Oakville dining room"
                fill
                sizes="(max-width: 1024px) 100vw, 448px"
                placeholder={imageBlurData["/assets/dishes/mains/PMJ05934.webp"] ? "blur" : "empty"}
                blurDataURL={imageBlurData["/assets/dishes/mains/PMJ05934.webp"]}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white text-center">
                <span className="text-[11px] uppercase tracking-luxury text-spice-300 font-semibold block mb-1">
                  Heritage Fire
                </span>
                <p className="font-serif text-lg font-light text-cream-100">
                  Clay oven fired with natural hardwood charcoal
                </p>
              </div>
            </div>

            <div className="hidden sm:block absolute -bottom-5 right-2 w-48 aspect-square rounded-2xl overflow-hidden border-4 border-cream-50 shadow-xl bg-cream-100">
              <Image
                src="/assets/gallery/PMJ06261.webp"
                alt="Live tandoor skewers and spiced kebabs"
                fill
                sizes="192px"
                placeholder={imageBlurData["/assets/gallery/PMJ06261.webp"] ? "blur" : "empty"}
                blurDataURL={imageBlurData["/assets/gallery/PMJ06261.webp"]}
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5 text-espresso-700"
          >
            <div className="relative pl-5 border-l-2 border-terracotta-500 py-1">
              <Quote className="w-7 h-7 text-terracotta-400/25 absolute -top-2 -left-2" />
              <p className="font-serif italic text-xl sm:text-2xl text-espresso-900 leading-snug">
                &ldquo;{restaurantInfo.story.quote}&rdquo;
              </p>
            </div>

            <p className="text-sm sm:text-base font-light leading-relaxed text-espresso-600">
              {restaurantInfo.story.paragraph1}
            </p>
            <p className="text-sm sm:text-base font-light leading-relaxed text-espresso-600">
              {restaurantInfo.story.paragraph2}
            </p>
            <p className="text-sm sm:text-base font-light leading-relaxed text-espresso-600">
              {restaurantInfo.story.paragraph3}
            </p>

            <div className="pt-4 border-t border-cream-300/80">
              <p className="font-serif italic text-espresso-800 text-sm mb-2">
                &ldquo;{restaurantInfo.story.closingQuote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-0.5 bg-terracotta-500" />
                <span className="text-xs uppercase tracking-luxury text-terracotta-700 font-semibold">
                  {restaurantInfo.story.chefTitle}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {restaurantInfo.highlights.map((item, index) => {
            const Icon = highlightIcons[index % highlightIcons.length];
            return (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-cream-100/80 border border-cream-300 hover:border-terracotta-300 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-terracotta-50 border border-terracotta-200/60 text-terracotta-600 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg text-espresso-900 font-medium mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-espresso-600 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
