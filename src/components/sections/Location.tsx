"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, ExternalLink, Compass } from "lucide-react";
import { HOTEL_INFO } from "@/data/content";
import SectionHeader from "@/components/SectionHeader";

const REGIONAL_DISTANCES = [
  { destination: "Nedumbassery Heritage Center", time: "3 mins", distance: "1.2 km" },
  { destination: "Angamaly Commercial Hub", time: "8 mins", distance: "4.5 km" },
  { destination: "Cherai Beach & Coastal Backwaters", time: "35 mins", distance: "22 km" },
  { destination: "Kochi City Center & Marine Drive", time: "45 mins", distance: "28 km" },
  { destination: "Athirappilly Majestic Waterfalls", time: "55 mins", distance: "42 km" },
];

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Location() {
  return (
    <section
      id="location"
      aria-label="Hotel Airlink Castle Location & Regional Surroundings"
      className="relative bg-white py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1680px] px-[clamp(20px,4vw,64px)]">
        
        <SectionHeader
          eyebrow="Find us"
          title={<>Nestled in Nedumbassery, <em>Kochi</em></>}
          subtitle="Direct arterial access to Central Kerala’s historic backwaters, spice trading heritage, and green sanctuaries."
          className="mb-12 lg:mb-16"
        />

        {/* 2-Column Layout: Distances Card & Clean Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Key Distances Column */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
            className="lg:col-span-5 flex flex-col justify-between bg-cream rounded-xl p-6 sm:p-8 border border-coffee/10 shadow-xs"
          >
            <div>
              <div className="flex items-center gap-3 pb-5 border-b border-coffee/10 mb-6">
                <div className="h-9 w-9 rounded-full bg-gold-light/70 flex items-center justify-center text-coffee">
                  <Compass size={18} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-normal text-coffee">
                    Regional Connectivity
                  </h3>
                  <p className="text-[11px] text-coffee/65 font-light">
                    Estimated travel times from our private retreat
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {REGIONAL_DISTANCES.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2 border-b border-coffee/6 last:border-0 hover:translate-x-1 transition-transform duration-200"
                  >
                    <span className="text-xs sm:text-sm text-coffee font-light">
                      {item.destination}
                    </span>
                    <div className="text-right shrink-0 ml-4">
                      <span className="text-xs font-semibold text-coffee block">
                        {item.time}
                      </span>
                      <span className="text-[10px] text-coffee/60 font-mono">
                        {item.distance}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Navigation CTA */}
            <div className="mt-8 pt-6 border-t border-coffee/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="text-xs text-coffee/80 font-light">
                <span className="font-semibold text-coffee block">Hotel Airlink Castle</span>
                <span>Airport Road, Nedumbassery, Kochi, Kerala 683572</span>
              </div>
              <a
                href={HOTEL_INFO.address.googleMapsEmbedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coffee"
              >
                <span>Navigate</span>
                <Navigation size={13} />
              </a>
            </div>
          </motion.div>

          {/* Interactive Map Column */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
            className="lg:col-span-7 relative min-h-[360px] lg:min-h-full rounded-xl overflow-hidden border border-coffee/10 shadow-xs"
          >
            <iframe
              title="Hotel Airlink Castle Location Map"
              src={HOTEL_INFO.address.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "380px" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter saturate-[0.85] contrast-[1.05]"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
