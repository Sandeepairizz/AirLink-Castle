"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ROOMS_DATA, HOTEL_INFO } from "@/data/content";
import { Check, ShieldCheck, ArrowRight, MessageSquare, Phone, Calendar, Users, Bed } from "lucide-react";

const DEFAULT_ROOM_ID = ROOMS_DATA[1].id;

const ROOM_ALIASES: Record<string, string> = {
  premium: "premium-suite",
  suite: "premium-suite",
  deluxe: "deluxe-room",
  standard: "standard-room",
  presidential: "presidential-suite",
};

function resolveRoomId(value: string): string | null {
  if (ROOMS_DATA.some((r) => r.id === value)) return value;
  return ROOM_ALIASES[value] ?? null;
}

function BookingContent() {
  const searchParams = useSearchParams();

  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [adults, setAdults] = useState("2");
  const [selectedRoomId, setSelectedRoomId] = useState(DEFAULT_ROOM_ID);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const qCheckin = searchParams.get("checkin");
    const qCheckout = searchParams.get("checkout");
    const qAdults = searchParams.get("adults");
    const qRoom = searchParams.get("room");

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const format = (d: Date) => d.toISOString().split("T")[0];

    setCheckin(qCheckin || format(today));
    setCheckout(qCheckout || format(tomorrow));
    if (qAdults) setAdults(qAdults);

    // Accept real room ids plus short legacy aliases; ignore "any" or unknown values.
    const resolved = qRoom ? resolveRoomId(qRoom) : null;
    if (resolved) setSelectedRoomId(resolved);
  }, [searchParams]);

  const activeRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) ?? ROOMS_DATA[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappInquiryUrl = `https://wa.me/919447054000?text=${encodeURIComponent(
    `Hello Airlink Castle Concierge, I would like to reserve the ${activeRoom.name} from ${checkin} to ${checkout} for ${adults} guests. Name: ${fullName || "Guest"}`
  )}`;

  return (
    <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Breadcrumb / Back link */}
      <div className="mb-6">
        <Link
          href="/"
          className="text-xs uppercase tracking-[0.16em] font-semibold text-coffee/60 hover:text-coffee transition-colors"
        >
          ← Return to Hotel Overview
        </Link>
      </div>

      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-coffee/60 font-semibold block mb-2">
          RESERVATIONS & PRIVATE SUITES
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.01em] text-coffee mb-3">
          Book Your Stay
        </h1>
        <p className="text-sm sm:text-base text-coffee/75 font-normal leading-[1.65]">
          Best rate guaranteed with personalized airport road arrival coordination and flexible check-in privileges.
        </p>
      </div>

      {submitted ? (
        <div className="max-w-xl mx-auto rounded-2xl bg-alabaster border border-coffee/15 p-8 text-center shadow-lg">
          <div className="h-12 w-12 rounded-full bg-coffee text-white flex items-center justify-center mx-auto mb-4">
            <Check className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-semibold tracking-normal text-coffee mb-2">
            Reservation Request Received
          </h2>
          <p className="text-sm text-coffee/75 font-normal leading-[1.65] mb-6">
            Thank you, <strong>{fullName}</strong>. Our reservations concierge is reviewing your request for the <strong>{activeRoom.name}</strong> ({checkin} to {checkout}). We will contact you via email ({email}) or WhatsApp shortly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto rounded-lg bg-[#25D366] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Confirm Instantly via WhatsApp</span>
            </a>
            <Link
              href="/"
              className="w-full sm:w-auto rounded-lg border border-coffee/20 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-coffee hover:bg-white transition-colors inline-flex items-center justify-center"
            >
              Return Home
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-coffee/15 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-normal text-coffee mb-4 pb-3 border-b border-coffee/10">
                1. Dates & Occupancy
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div>
                  <label htmlFor="bk-checkin" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                    Check-in
                  </label>
                  <input
                    id="bk-checkin"
                    type="date"
                    value={checkin}
                    onChange={(e) => setCheckin(e.target.value)}
                    required
                    className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                  />
                </div>

                <div>
                  <label htmlFor="bk-checkout" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                    Check-out
                  </label>
                  <input
                    id="bk-checkout"
                    type="date"
                    value={checkout}
                    onChange={(e) => setCheckout(e.target.value)}
                    required
                    className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                  />
                </div>

                <div>
                  <label htmlFor="bk-adults" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                    Guests
                  </label>
                  <select
                    id="bk-adults"
                    value={adults}
                    onChange={(e) => setAdults(e.target.value)}
                    className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                  >
                    <option value="1">1 Adult</option>
                    <option value="2">2 Adults</option>
                    <option value="3">3 Adults</option>
                    <option value="4">4+ Adults / Family</option>
                  </select>
                </div>
              </div>

              <h2 className="text-2xl font-semibold tracking-normal text-coffee mb-4 pb-3 border-b border-coffee/10">
                2. Select Preferred Suite
              </h2>

              <div className="space-y-3 mb-6">
                {ROOMS_DATA.map((room) => {
                  const isSelected = room.id === selectedRoomId;
                  return (
                    <div
                      key={room.id}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`cursor-pointer rounded-xl p-4 border transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                        isSelected
                          ? "border-coffee bg-coffee/[0.04] ring-1 ring-coffee"
                          : "border-coffee/15 hover:border-coffee/40 bg-white"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`h-2.5 w-2.5 rounded-full ${isSelected ? "bg-coffee" : "bg-coffee/20"}`} />
                          <h3 className="font-bold text-coffee text-base">{room.name}</h3>
                        </div>
                        <p className="text-xs text-coffee/70 line-clamp-1">{room.description}</p>
                        <div className="flex items-center gap-3 text-xs text-coffee/60 mt-1 font-mono">
                          <span>{room.size}</span>
                          <span>•</span>
                          <span>{room.bed}</span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs text-coffee/60 uppercase block">Starting from</span>
                        <span className="text-lg font-black text-coffee">{room.ratePlaceholder}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <h2 className="text-2xl font-semibold tracking-normal text-coffee mb-4 pb-3 border-b border-coffee/10">
                3. Guest Details
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-name" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                    />
                  </div>

                  <div>
                    <label htmlFor="bk-phone" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-email" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="bk-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                  />
                </div>

                <div>
                  <label htmlFor="bk-requests" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="bk-requests"
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Flight delay arrival time, dietary preferences, extra bedding..."
                    className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-coffee text-white py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-walnut transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  <span>Request Booking Reservation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Booking Summary & Direct Concierge (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-coffee/15 bg-alabaster p-6 shadow-sm sticky top-28">
              <h3 className="text-base font-bold uppercase tracking-wider text-coffee mb-4 pb-2 border-b border-coffee/10">
                Reservation Summary
              </h3>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex items-center justify-between text-coffee/70">
                  <span className="flex items-center gap-2">
                    <Bed className="h-4 w-4 text-coffee/50" />
                    <span>Selected Room:</span>
                  </span>
                  <strong className="text-coffee font-semibold">{activeRoom.name}</strong>
                </div>

                <div className="flex items-center justify-between text-coffee/70">
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-coffee/50" />
                    <span>Dates:</span>
                  </span>
                  <span className="text-coffee font-medium">{checkin} → {checkout}</span>
                </div>

                <div className="flex items-center justify-between text-coffee/70">
                  <span className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-coffee/50" />
                    <span>Occupancy:</span>
                  </span>
                  <span className="text-coffee font-medium">{adults} Guests</span>
                </div>

                <div className="pt-3 border-t border-coffee/10 flex items-center justify-between">
                  <span className="text-coffee font-semibold">Estimated Rate:</span>
                  <span className="text-xl font-black text-coffee">{activeRoom.ratePlaceholder}</span>
                </div>
              </div>

              {/* Inclusions */}
              <div className="rounded-xl bg-white p-4 mb-6 border border-coffee/10">
                <h4 className="text-xs uppercase tracking-wider font-bold text-coffee mb-2.5">
                  Complimentary Inclusions
                </h4>
                <ul className="space-y-1.5 text-xs text-coffee/75">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>High-speed Wi-Fi across the property</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Rooftop swimming pool & fitness center access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Free cancellation up to 24 hours prior</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>24/7 front desk concierge & airport road transit support</span>
                  </li>
                </ul>
              </div>

              {/* Direct Concierge Contact */}
              <div className="space-y-3">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-xl bg-[#25D366] text-white py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Instant WhatsApp Booking</span>
                </a>

                <a
                  href={`tel:${HOTEL_INFO.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="w-full rounded-xl border border-coffee/20 bg-white py-3 text-xs font-bold uppercase tracking-wider text-coffee hover:bg-coffee hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {HOTEL_INFO.contact.phone}</span>
                </a>
              </div>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-coffee/60">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Zero advance deposit required for reservations</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-white text-coffee flex flex-col justify-between">
      <Navbar />
      <main>
        <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center text-sm font-mono text-coffee/60">Loading reservations...</div>}>
          <BookingContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
