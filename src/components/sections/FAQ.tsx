"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_DATA } from "@/data/content";
import SectionHeader from "@/components/SectionHeader";

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="relative bg-cream pt-20 pb-28 lg:pt-28 lg:pb-36 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(20px,4vw,64px)]">
        
        <SectionHeader
          eyebrow="Questions"
          align="center"
          title={<>Frequently asked <em>questions</em></>}
          subtitle="Essential guidance regarding check-in times, suite amenities, private dining reservations, and hotel policies."
          className="mb-12 lg:mb-16"
        />

        {/* Clean Accordion List */}
        <div className="max-w-3xl mx-auto space-y-3.5">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: EXPO_OUT }}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white border-gold/70 shadow-[0_24px_48px_-32px_rgba(60,40,22,0.45)]"
                    : "bg-white/70 border-coffee/10 hover:border-gold/50 hover:bg-white shadow-2xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-dark rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-mono tracking-wider font-medium transition-colors ${isOpen ? "text-gold-dark" : "text-coffee/45"}`}>
                      0{index + 1}
                    </span>
                    <h3
                      className="text-sm sm:text-base text-coffee font-semibold tracking-tight"
                    >
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    size={17}
                    className={`text-coffee/60 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-gold-dark" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EXPO_OUT }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm text-coffee/80 font-normal leading-relaxed border-t border-coffee/6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
