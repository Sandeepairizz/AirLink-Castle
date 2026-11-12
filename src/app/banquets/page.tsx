"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BANQUETS_DATA, HOTEL_INFO } from "@/data/content";
import { Check, MessageSquare, Phone, Users, Calendar, MapPin, ArrowRight } from "lucide-react";

export default function BanquetsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [attendees, setAttendees] = useState("100-250");
  const [eventType, setEventType] = useState("Wedding Reception");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappInquiryUrl = `https://wa.me/919447054000?text=${encodeURIComponent(
    `Hello Airlink Castle Banquet Team, I would like to inquire about hosting a ${eventType} for ${attendees} guests on ${date || "an upcoming date"}. Contact: ${name || "Guest"}`
  )}`;

  return (
    <div className="min-h-screen bg-white text-coffee flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-6">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.16em] font-semibold text-coffee/60 hover:text-coffee transition-colors"
          >
            ← Return to Hotel Overview
          </Link>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-coffee/60 font-semibold block mb-2">
            CELEBRATIONS & CONFERENCES
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-coffee mb-3">
            Banquets & Events
          </h1>
          <p className="text-sm sm:text-base text-coffee/75 font-normal leading-[1.65]">
            Host magnificent weddings, international corporate symposiums, and starlit open-air galas in Nedumbassery, Kochi.
          </p>
        </div>

        {/* Venues Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {BANQUETS_DATA.map((venue) => (
            <div
              key={venue.id}
              className="rounded-2xl border border-coffee/15 bg-alabaster/30 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-coffee/60 font-semibold block mb-1">
                  {venue.type}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-coffee mb-2">
                  {venue.name}
                </h3>
                <div className="flex items-center gap-2 text-xs font-semibold text-coffee/80 mb-3">
                  <Users className="h-4 w-4 text-coffee/50" />
                  <span>{venue.capacity}</span>
                </div>
                <p className="text-xs sm:text-sm text-coffee/75 font-normal leading-[1.65] mb-4">
                  {venue.description}
                </p>
              </div>

              <div className="pt-4 border-t border-coffee/10">
                <span className="text-[11px] text-coffee/60 block font-medium">Ideal For:</span>
                <span className="text-xs text-coffee/90 font-light">{venue.idealFor}</span>
              </div>
            </div>
          ))}
        </div>

        {/* RFP Inquiry Form */}
        <div className="max-w-2xl mx-auto rounded-2xl border border-coffee/15 bg-white p-6 sm:p-10 shadow-sm">
          {submitted ? (
            <div className="text-center py-6">
              <div className="h-12 w-12 rounded-full bg-[#3C2816] text-white flex items-center justify-center mx-auto mb-4">
                <Check className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-coffee mb-2">
                Inquiry Successfully Sent
              </h2>
              <p className="text-sm text-coffee/75 font-normal leading-[1.65] mb-6">
                Thank you, <strong>{name}</strong>. Our events coordination team has received your RFP for <strong>{eventType}</strong>. We will get in touch with detailed packages and floor plans.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#25D366] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Connect with Banquet Coordinator</span>
                </a>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight text-coffee mb-2">
                Request an Event Proposal (RFP)
              </h2>
              <p className="text-xs text-coffee/70 font-light mb-6">
                Fill in your expected requirements below or speak directly with our event director.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ev-name" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                      Contact Name *
                    </label>
                    <input
                      id="ev-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                    />
                  </div>

                  <div>
                    <label htmlFor="ev-phone" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="ev-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 94470 54000"
                      className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="ev-type" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                      Event Nature
                    </label>
                    <select
                      id="ev-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                    >
                      <option value="Wedding Reception">Wedding / Reception</option>
                      <option value="Corporate Seminar">Corporate Seminar / AGM</option>
                      <option value="Celebration Lawn Gala">Lawn Party / Gala Dinner</option>
                      <option value="Birthday / Anniversary">Anniversary / Social</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="ev-date" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                      Target Date
                    </label>
                    <input
                      id="ev-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                    />
                  </div>

                  <div>
                    <label htmlFor="ev-guests" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                      Estimated Guests
                    </label>
                    <select
                      id="ev-guests"
                      value={attendees}
                      onChange={(e) => setAttendees(e.target.value)}
                      className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                    >
                      <option value="30-80">30 - 80 Attendees</option>
                      <option value="100-250">100 - 250 Guests</option>
                      <option value="250-500">250 - 500 Guests</option>
                      <option value="500+">500+ Grand Gathering</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="ev-email" className="block text-xs uppercase tracking-wider font-semibold text-coffee/70 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="ev-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-coffee/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-coffee focus:outline-none focus:ring-1 focus:ring-coffee"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#3C2816] text-white py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-[#4E3C2B] transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  <span>Submit Banquet Proposal Request</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-coffee/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-coffee/70">
                <a
                  href={`tel:${HOTEL_INFO.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="hover:text-coffee font-semibold flex items-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call {HOTEL_INFO.contact.phone}</span>
                </a>
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-1.5"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

