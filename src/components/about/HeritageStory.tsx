"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Sparkles, Wine, HeartHandshake, Quote } from "lucide-react";
import { restaurantInfo } from "@/data/restaurantInfo";
import { SectionHeading } from "@/components/common/SectionHeading";

export const HeritageStory: React.FC = () => {
  const highlightIcons = [Flame, Sparkles, Wine, HeartHandshake];

  return (
    <section id="story" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-cream-50 overflow-hidden">
      {/* Background Decorative Pattern & Leaves */}
      <div className="absolute top-12 -right-16 w-64 h-64 opacity-10 pointer-events-none">
        <Image src="/assets/branding/leaf1.png" alt="Leaf motif" fill className="object-contain" />
      </div>
      <div className="absolute bottom-12 -left-16 w-64 h-64 opacity-10 pointer-events-none rotate-90">
        <Image src="/assets/branding/leaf2.png" alt="Leaf motif" fill className="object-contain" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <SectionHeading
          subtitle="The Clay Oven Legacy"
          title="Flavours Rooted in Ancient Fire & Heritage"
          description="At tandùr, the charcoal embers glow at 900°F, preserving the centuries-old art of clay-oven baking, slow dum-cooking, and aromatic spice alchemy in Oakville."
        />

        {/* Editorial Story Layout */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Overlapping Visual Composition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            {/* Primary Tall Arched Image */}
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden border-2 border-terracotta-400/20 shadow-luxury bg-cream-200">
              <Image
                src="/assets/dishes/mains/PMJ05934.jpg"
                alt="Clay oven cooking artistry at tandùr Kitchen & Bar"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white text-center">
                <span className="text-xs uppercase tracking-luxury text-spice-300 font-semibold block mb-1">
                  Heritage Fire
                </span>
                <p className="font-serif text-lg font-light text-cream-100">
                  Clay oven fired with natural hardwood charcoal
                </p>
              </div>
            </div>

            {/* Overlapping Secondary Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -bottom-8 -right-2 sm:right-4 w-52 sm:w-64 aspect-square rounded-2xl overflow-hidden border-4 border-cream-50 shadow-2xl bg-cream-100 hidden sm:block"
            >
              <Image
                src="/assets/gallery/PMJ06261.jpg"
                alt="Live tandoor skewers and spiced kebabs"
                fill
                sizes="256px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white text-center">
                <span className="text-[10px] uppercase tracking-luxury text-spice-300 font-bold block">
                  Artisanal Craft
                </span>
                <p className="font-serif text-xs text-cream-100">Blistered Naans & Smoky Tikkas</p>
              </div>
            </motion.div>

            {/* Emblem Floating Stamp */}
            <div className="absolute -top-6 -left-4 sm:left-0 w-20 h-20 rounded-full bg-cream-100 border border-terracotta-300 shadow-lg flex items-center justify-center p-3">
              <Image
                src="/assets/branding/tandur_logo_badge.png"
                alt="tandùr insignia"
                fill
                className="object-contain p-2"
              />
            </div>
          </motion.div>

          {/* Right Column: Narrative Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 text-espresso-700"
          >
            {/* Quote Callout */}
            <div className="relative pl-6 border-l-2 border-terracotta-500 py-1">
              <Quote className="w-8 h-8 text-terracotta-400/30 absolute -top-3 -left-3" />
              <p className="font-serif italic text-xl sm:text-2xl text-espresso-900 leading-snug">
                &ldquo;{restaurantInfo.story.quote}&rdquo;
              </p>
            </div>

            <p className="text-base sm:text-lg font-light leading-relaxed text-espresso-600">
              {restaurantInfo.story.paragraph1}
            </p>

            <p className="text-base sm:text-lg font-light leading-relaxed text-espresso-600">
              {restaurantInfo.story.paragraph2}
            </p>

            <p className="text-base sm:text-lg font-light leading-relaxed text-espresso-600">
              {restaurantInfo.story.paragraph3}
            </p>

            {/* Closing Founder / Team Note */}
            <div className="pt-6 border-t border-cream-300/80">
              <p className="font-serif italic text-espresso-800 text-sm sm:text-base mb-2">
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

        {/* 4 Brand Pillars Grid */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {restaurantInfo.highlights.map((item, index) => {
            const Icon = highlightIcons[index % highlightIcons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-cream-100/70 border border-cream-300 hover:border-terracotta-300/50 hover:bg-cream-100 transition-all duration-300 hover:shadow-md group"
              >
                <div className="w-12 h-12 rounded-xl bg-terracotta-50 border border-terracotta-200/50 text-terracotta-600 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-terracotta-600 group-hover:text-white transition-all duration-300 shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg text-espresso-900 font-medium mb-2">{item.title}</h4>
                <p className="text-sm text-espresso-600 font-light leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
