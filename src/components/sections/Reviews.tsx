"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, CheckCircle } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

interface GuestReview {
  id: string;
  author: string;
  role: string;
  quote: string;
  rating: number;
}

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FEATURED_REVIEW: GuestReview & { heroImage: string } = {
  id: "feat-1",
  author: "Samantha Lee",
  role: "London, UK · Leisure Guest",
  quote:
    "The quiet sanctuary we needed in Nedumbassery. Outstanding Kerala seafood at Simply Fish, whisper-quiet suites, and restorative comfort.",
  rating: 5,
  heroImage: "/img/about/02.webp",
};

const GRID_REVIEWS: GuestReview[] = [
  {
    id: "rev-1",
    author: "Capt. Rajesh Varma",
    role: "Bengaluru · Business Retreat",
    quote:
      "The bespoke wooden interiors and silent climate control made all the difference for our rest. Courteous round-the-clock service and exceptional hospitality.",
    rating: 5,
  },
  {
    id: "rev-2",
    author: "Elena Rostova",
    role: "London · Holiday Traveler",
    quote:
      "The rooftop swimming pool overlooking endless coconut canopies was blissful. Five specialty dining options made every meal an experience in itself.",
    rating: 5,
  },
  {
    id: "rev-3",
    author: "Dr. Mathew Joseph",
    role: "Kochi · Private Event Host",
    quote:
      "Hosted a private anniversary banquet in the Regent Hall. Impeccable catering, expansive parking, and an attentive coordination team.",
    rating: 5,
  },
  {
    id: "rev-4",
    author: "Priya & Anand Nair",
    role: "Dubai, UAE · Family Vacation",
    quote:
      "Spacious suites with genuine Kerala architectural warmth. The children loved the rooftop pool and Castle Cafe’s freshly baked morning pastries.",
    rating: 5,
  },
];

/** Initials shown in place of a portrait, e.g. "Priya & Anand Nair" -> "PA". */
function initials(name: string): string {
  return name
    .replace(/^(Capt|Dr|Mr|Mrs|Ms)\.?\s+/i, "")
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function Monogram({ name, size }: { name: string; size: "sm" | "lg" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border border-gold/50 bg-gold-light/60 font-display font-semibold text-coffee ${
        size === "lg" ? "h-12 w-12 text-xl" : "h-9 w-9 text-base"
      }`}
    >
      {initials(name)}
    </span>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      aria-label="What Our Guests Say"
      className="relative bg-alabaster py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1680px] px-[clamp(20px,4vw,64px)]">
        
        <SectionHeader
          eyebrow="Guests"
          align="center"
          title={<>What our guests <em>cherish</em></>}
          subtitle="Reflections of quiet comfort, attentive hospitality, and restful stays in Nedumbassery."
          className="mb-12 lg:mb-16"
        />

        {/* Featured Editorial Review Card with Subtle Radius */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EXPO_OUT }}
          className="relative mb-8 lg:mb-10 overflow-hidden rounded-xl bg-white border border-coffee/10 p-6 sm:p-10 lg:p-12 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Quote & Author */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-6 text-coffee">
                  {[...Array(FEATURED_REVIEW.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#C5A880" stroke="none" />
                  ))}
                  <span className="ml-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    5.0 · Verified Stay
                  </span>
                </div>

                <blockquote
                  className="font-display text-[clamp(1.75rem,2.8vw,2.6rem)] font-medium italic text-coffee leading-[1.15] tracking-normal mb-8"
                >
                  &ldquo;{FEATURED_REVIEW.quote}&rdquo;
                </blockquote>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-coffee/10">
                <Monogram name={FEATURED_REVIEW.author} size="lg" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-coffee">
                      {FEATURED_REVIEW.author}
                    </span>
                    <CheckCircle size={13} className="text-gold-dark" />
                  </div>
                  <span className="text-xs text-coffee/65 font-light">
                    {FEATURED_REVIEW.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Atmosphere Image */}
            <div className="lg:col-span-5 relative aspect-[16/11] lg:aspect-[4/3] rounded-lg overflow-hidden border border-coffee/10">
              <Image
                src={FEATURED_REVIEW.heroImage}
                alt="Rooftop swimming pool and sundeck at Hotel Airlink Castle"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* 4-Column Grid Reviews with Subtle Radius */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GRID_REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: EXPO_OUT }}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="flex flex-col justify-between rounded-xl bg-white border border-coffee/10 p-6 shadow-xs hover:border-gold/60 hover:shadow-[0_24px_48px_-28px_rgba(60,40,22,0.45)] transition-[border-color,box-shadow] duration-300"
            >
              <div>
                <div className="flex items-center gap-1 text-coffee mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={13} fill="#C5A880" stroke="none" />
                  ))}
                </div>

                <p
                  className="text-sm sm:text-[0.9375rem] text-coffee/85 font-normal leading-relaxed mb-6"
                >
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-coffee/8">
                <Monogram name={review.author} size="sm" />
                <div>
                  <h3 className="text-xs font-semibold text-coffee leading-none mb-1">
                    {review.author}
                  </h3>
                  <span className="text-[11px] text-coffee/60 font-light block leading-none">
                    {review.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
