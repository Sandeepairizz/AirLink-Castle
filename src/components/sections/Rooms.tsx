"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check } from "lucide-react";
import { ROOMS_DATA, RoomItem } from "@/data/content";
import { IMAGES } from "@/data/images";
import SectionHeader from "@/components/SectionHeader";

export default function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<RoomItem | null>(null);

  // Feature top 3 suites on homepage
  const featuredRooms = ROOMS_DATA.slice(0, 3);

  return (
    <section
      id="rooms"
      aria-label="Hotel Rooms and Signature Suites"
      className="relative bg-white py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1680px] px-[clamp(20px,4vw,64px)]">
        <SectionHeader
          eyebrow="Stay"
          title={<>Rooms &amp; signature <em>suites</em></>}
          subtitle="Fifty-four private rooms crafted for stillness, comfort, and restorative stays in Nedumbassery."
          action={
            <Link href="/booking" className="link-arrow">
              View all 54 rooms &amp; rates
              <span aria-hidden="true" className="arrow">→</span>
            </Link>
          }
        />

        {/* 3-Column Luxury Suite Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredRooms.map((room, index) => {
            const imageInfo = IMAGES.rooms[room.imageKey];

            return (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="card-lift group flex flex-col bg-white rounded-xl overflow-hidden border border-coffee/10 shadow-xs"
              >
                {/* Photo with Hover Zoom */}
                <div className="relative aspect-[16/10] overflow-hidden bg-coffee/5">
                  <Image
                    src={imageInfo.src}
                    alt={imageInfo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                  {/* Starting Rate Badge */}
                  <div className="absolute bottom-3.5 right-3.5 text-right">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                      From
                    </span>
                    <span className="font-display text-2xl font-semibold leading-none text-white drop-shadow">
                      ₹{room.startingRate.toLocaleString("en-IN")}
                      <span className="font-sans text-[11px] font-normal opacity-85"> / night</span>
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className="font-display text-2xl text-coffee font-semibold tracking-normal mb-2 group-hover:text-walnut transition-colors"
                    >
                      {room.name}
                    </h3>

                    {/* Spec Highlights */}
                    <div className="flex items-center gap-2 text-xs text-coffee/70 font-medium mb-4">
                      <span>{room.size}</span>
                      <span className="text-gold">•</span>
                      <span>{room.bed}</span>
                      <span className="text-gold">•</span>
                      <span>{room.view}</span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="pt-3 border-t border-coffee/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRoom(room)}
                      className="link-arrow py-1.5"
                    >
                      Details
                      <span aria-hidden="true" className="arrow">→</span>
                    </button>
                    <Link
                      href={`/booking?room=${room.id}`}
                      className="btn-primary px-4 py-2"
                    >
                      Reserve
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 text-center">
          <Link
            href="/booking"
            className="btn-outline gap-3 px-8 py-3"
          >
            <span>Explore all accommodations &amp; suites</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Room Details Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedRoom(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-coffee/15 max-h-[90vh] flex flex-col"
            >
              {/* Modal Image */}
              <div className="relative aspect-[16/9] w-full shrink-0">
                <Image
                  src={IMAGES.rooms[selectedRoom.imageKey].src}
                  alt={selectedRoom.name}
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedRoom(null)}
                  className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/75 transition-colors"
                  aria-label="Close dialog"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto">
                <h3
                  className="font-display text-3xl sm:text-4xl text-coffee font-semibold tracking-normal mb-2"
                >
                  {selectedRoom.name}
                </h3>
                <p className="text-sm text-coffee/75 font-light leading-relaxed mb-6">
                  {selectedRoom.description}
                </p>

                {/* Amenities List */}
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-coffee mb-3">
                  Included Amenities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                  {selectedRoom.amenities.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-coffee/80 font-light">
                      <Check size={14} className="text-gold-dark shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Modal Footer CTA */}
                <div className="flex items-center justify-between pt-6 border-t border-coffee/10">
                  <div>
                    <span className="font-display text-3xl font-semibold text-coffee">
                      ₹{selectedRoom.startingRate.toLocaleString("en-IN")}
                      <span className="text-xs font-sans font-normal opacity-75"> / night</span>
                    </span>
                  </div>
                  <Link
                    href={`/booking?room=${selectedRoom.id}`}
                    className="btn-primary px-6 py-2.5"
                  >
                    Reserve now
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
