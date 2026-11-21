"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";

/* ─── Constants ─────────────────────────────────────────────────────────────── */
const POSTER_SRC = "/img/about/01.webp";

/* ─── Date helpers (client-side only to prevent hydration mismatch) ───────── */
function toLocalDateString(d: Date): string {
  const yyyy = d.getFullYear();
  const mm   = String(d.getMonth() + 1).padStart(2, "0");
  const dd   = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr + "T00:00:00");
  d.setDate(d.getDate() + days);
  return toLocalDateString(d);
}

export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const router         = useRouter();

  /* Section refs */
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef   = useRef<HTMLVideoElement | null>(null);

  /* Video states */
  const [videoReady,  setVideoReady]  = useState(false);
  const [videoError,  setVideoError]  = useState(false);
  const [isPlaying,   setIsPlaying]   = useState(true);
  const userPaused    = useRef(false);

  /* Booking form state */
  const [checkin,  setCheckin]  = useState("");
  const [checkout, setCheckout] = useState("");
  const [adults,   setAdults]   = useState("2");
  const [room,     setRoom]     = useState("any");
  const [minDate,  setMinDate]  = useState("");

  /* Client-side dates initialization */
  useEffect(() => {
    const today    = toLocalDateString(new Date());
    const tomorrow = addDays(today, 1);
    setCheckin(today);
    setCheckout(tomorrow);
    setMinDate(today);
  }, []);

  /* Pause video immediately when reduced motion is preferred */
  useEffect(() => {
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [prefersReduced]);

  const handleCanPlay = useCallback(() => setVideoReady(true), []);
  const handleError   = useCallback(() => setVideoError(true),  []);

  /* Playback toggle */
  const togglePlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
      userPaused.current = false;
    } else {
      video.pause();
      setIsPlaying(false);
      userPaused.current = true;
    }
  }, []);

  /* Check-in change logic */
  const handleCheckinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newCheckin = e.target.value;
    setCheckin(newCheckin);
    if (!checkout || checkout <= newCheckin) {
      setCheckout(addDays(newCheckin, 1));
    }
  };

  /* Form submission */
  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams({
      checkin,
      checkout,
      adults,
      room,
    });
    router.push(`/booking?${params.toString()}`);
  };

  /* ── Scroll-driven transformations ── */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  /* Text separation & fading */
  const airlinkX       = useTransform(scrollYProgress, [0, 0.45], ["0%", "-40vw"]);
  const castleX        = useTransform(scrollYProgress, [0, 0.45], ["0%", "40vw"]);
  const airlinkYMobile = useTransform(scrollYProgress, [0, 0.45], ["0%", "-30vh"]);
  const castleYMobile  = useTransform(scrollYProgress, [0, 0.45], ["0%", "30vh"]);
  const textOpacity    = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  /* Video card smooth expansion with subtle border radius (14px -> 0px) */
  const cardWidth   = useTransform(scrollYProgress, [0, 0.65], ["28%", "100%"]);
  const cardHeight  = useTransform(scrollYProgress, [0, 0.65], ["26%", "100%"]);
  const cardRadius  = useTransform(scrollYProgress, [0, 0.55], [14, 0]);

  /* Cinematic overlay & booking card when full bleed */
  const scrimOpacity   = useTransform(scrollYProgress, [0.45, 0.7], [0, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0.65, 0.88], [0, 1]);
  const overlayY       = useTransform(scrollYProgress, [0.65, 0.88], [35, 0]);

  /* State to control interactivity safely without SSR hydration mismatch */
  const [isOverlayInteractive, setIsOverlayInteractive] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setIsOverlayInteractive(latest >= 0.72);
  });

  const minCheckout = checkin ? addDays(checkin, 1) : "";

  return (
    <section
      ref={sectionRef}
      aria-label="Hero — Hotel Airlink Castle"
      className="relative w-full h-[220vh] bg-white text-coffee select-none"
    >
      {/* ── Sticky Viewport Window ── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

        {/* ── Center Stage: Desktop side-by-side & Mobile Top/Bottom ── */}
        <div className="relative z-10 w-full flex items-center justify-center px-4 sm:px-8">
          
          {/* Desktop Composition: Airlink [ The Video Card ] Castle */}
          <div className="relative w-full max-w-[1680px] hidden md:flex items-center justify-center">
            {/* Left Display Word: Airlink */}
            <motion.span
              style={{
                fontWeight: 600,
                letterSpacing: "0.02em",
                ...(prefersReduced ? {} : { x: airlinkX, opacity: textOpacity }),
              }}
              className="font-display select-none text-coffee uppercase whitespace-nowrap text-[clamp(2.5rem,7.8vw,10.2rem)] leading-none text-right flex-1"
            >
              Airlink
            </motion.span>

            {/* Invisible structural spacer keeping natural gap for the video */}
            <div className="w-[clamp(140px,28vw,460px)] aspect-[16/10] invisible flex-shrink-0" />

            {/* Right Display Word: Castle */}
            <motion.span
              style={{
                fontWeight: 600,
                letterSpacing: "0.02em",
                ...(prefersReduced ? {} : { x: castleX, opacity: textOpacity }),
              }}
              className="font-display select-none text-coffee uppercase whitespace-nowrap text-[clamp(2.5rem,7.8vw,10.2rem)] leading-none text-left flex-1"
            >
              Castle
            </motion.span>
          </div>

          {/* Mobile Composition: Airlink on TOP of video, Castle on BOTTOM of video */}
          <div className="relative w-full flex md:hidden flex-col items-center justify-center gap-3">
            <motion.span
              style={{
                fontWeight: 600,
                letterSpacing: "0.02em",
                ...(prefersReduced ? {} : { y: airlinkYMobile, opacity: textOpacity }),
              }}
              className="font-display select-none text-coffee uppercase whitespace-nowrap text-[clamp(2.6rem,13vw,4.2rem)] leading-none text-center"
            >
              Airlink
            </motion.span>

            {/* Invisible spacer matching initial mobile video footprint */}
            <div className="w-[clamp(240px,78vw,340px)] aspect-[16/10] invisible flex-shrink-0" />

            <motion.span
              style={{
                fontWeight: 600,
                letterSpacing: "0.02em",
                ...(prefersReduced ? {} : { y: castleYMobile, opacity: textOpacity }),
              }}
              className="font-display select-none text-coffee uppercase whitespace-nowrap text-[clamp(2.6rem,13vw,4.2rem)] leading-none text-center"
            >
              Castle
            </motion.span>
          </div>
        </div>

        {/* ── The Cinematic Video Card (Centered with subtle initial border-radius) ── */}
        <motion.div
          style={
            prefersReduced
              ? {
                  width: "100%",
                  height: "100%",
                  borderRadius: 0,
                }
              : {
                  width: cardWidth,
                  height: cardHeight,
                  borderRadius: cardRadius,
                }
          }
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-xl bg-coffee border border-coffee/15 z-0"
        >
          {!videoError && (
            <video
              ref={videoRef}
              src="/hero.mp4"
              poster={POSTER_SRC}
              autoPlay={!prefersReduced}
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              onCanPlayThrough={handleCanPlay}
              onLoadedData={handleCanPlay}
              onError={handleError}
              className="w-full h-full object-cover transition-opacity duration-700"
              style={{ opacity: videoReady ? 1 : 0.85 }}
            />
          )}

          {/* Scrim overlay that deepens gracefully when the video covers full screen */}
          <motion.div
            style={prefersReduced ? { opacity: 0.7 } : { opacity: scrimOpacity }}
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30 pointer-events-none"
          />

          {/* Pause / Play micro control */}
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause ambient video" : "Play ambient video"}
            className="absolute bottom-4 right-4 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white/90 backdrop-blur-md transition-all hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
          </button>
        </motion.div>

        {/* ── Scroll cue (fades out as soon as the visitor starts scrolling) ── */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: scrollCueOpacity }}
            className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 sm:bottom-8"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-coffee/60">
              Scroll
            </span>
            <span className="relative block h-10 w-px overflow-hidden bg-coffee/15">
              <motion.span
                className="absolute inset-x-0 top-0 block h-1/2 bg-gold-dark"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
              />
            </span>
          </motion.div>
        )}

        {/* ── Full-Bleed Cinematic Content Overlay (Reveals when card expands) ── */}
        <motion.div
          style={
            prefersReduced
              ? {}
              : {
                  opacity: overlayOpacity,
                  y: overlayY,
                }
          }
          className={`absolute inset-0 z-20 flex flex-col justify-end pb-8 sm:pb-12 lg:pb-16 ${
            isOverlayInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div
            className="mx-auto w-full max-w-[1680px]"
            style={{ padding: "0 clamp(20px,4vw,64px)" }}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              
              {/* Left headline */}
              <div className="max-w-[720px]">
                <span className="eyebrow mb-4 text-gold-light">Nedumbassery · Kochi</span>
                <h1
                  className="text-[clamp(2.6rem,5.2vw,5rem)] text-white font-semibold leading-[1.02] tracking-[-0.01em] mb-5"
                >
                  A private <em className="text-gold-light">sanctuary</em>, made for rest.
                </h1>
                <p
                  className="text-white/85 text-[clamp(0.95rem,1.15vw,1.125rem)] font-normal leading-[1.65] tracking-[-0.01em] max-w-[560px]"
                >
                  Fifty-four guest rooms, five dining experiences, and a rooftop pool, crafted for serenity and independent luxury.
                </p>
              </div>

              {/* Right: Glass Dark Booking Card */}
              <div className={`w-full lg:w-[480px] ${isOverlayInteractive ? "pointer-events-auto" : "pointer-events-none"}`}>
                <div
                  className="rounded-xl p-5 sm:p-6 text-white border border-white/20 shadow-2xl"
                  style={{
                    backgroundColor: "rgba(60,40,22,0.55)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                  }}
                >
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                    <span
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90"
                    >
                      Plan your stay
                    </span>
                    <span className="text-xs text-gold-light/80">
                      Best rate guarantee
                    </span>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="flex flex-col gap-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="hero-checkin"
                          className="block text-xs uppercase tracking-wider text-white/70 mb-1.5"
                        >
                          Check-in
                        </label>
                        <div className="relative">
                          <input
                            id="hero-checkin"
                            type="date"
                            value={checkin}
                            min={minDate || undefined}
                            onChange={handleCheckinChange}
                            disabled={!isOverlayInteractive}
                            required
                            className="w-full rounded-lg bg-white/10 px-3 py-2.5 text-sm text-white border border-white/20 focus:outline-none focus:ring-1 focus:ring-white disabled:opacity-50"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="hero-checkout"
                          className="block text-xs uppercase tracking-wider text-white/70 mb-1.5"
                        >
                          Check-out
                        </label>
                        <div className="relative">
                          <input
                            id="hero-checkout"
                            type="date"
                            value={checkout}
                            min={minCheckout}
                            onChange={(e) => setCheckout(e.target.value)}
                            disabled={!isOverlayInteractive}
                            required
                            className="w-full rounded-lg bg-white/10 px-3 py-2.5 text-sm text-white border border-white/20 focus:outline-none focus:ring-1 focus:ring-white disabled:opacity-50"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="hero-guests"
                          className="block text-xs uppercase tracking-wider text-white/70 mb-1.5"
                        >
                          Guests
                        </label>
                        <select
                          id="hero-guests"
                          value={adults}
                          onChange={(e) => setAdults(e.target.value)}
                          disabled={!isOverlayInteractive}
                          className="w-full rounded-lg bg-white/10 px-3 py-2.5 text-sm text-white border border-white/20 focus:outline-none focus:ring-1 focus:ring-white disabled:opacity-50 [&>option]:bg-coffee [&>option]:text-white"
                        >
                          <option value="1">1 Adult</option>
                          <option value="2">2 Adults</option>
                          <option value="3">3 Adults</option>
                          <option value="4">4+ Adults</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="hero-room-type"
                          className="block text-xs uppercase tracking-wider text-white/70 mb-1.5"
                        >
                          Room Type
                        </label>
                        <select
                          id="hero-room-type"
                          value={room}
                          onChange={(e) => setRoom(e.target.value)}
                          disabled={!isOverlayInteractive}
                          className="w-full rounded-lg bg-white/10 px-3 py-2.5 text-sm text-white border border-white/20 focus:outline-none focus:ring-1 focus:ring-white disabled:opacity-50 [&>option]:bg-coffee [&>option]:text-white"
                        >
                          <option value="any">All Suites</option>
                          <option value="deluxe">Deluxe Room</option>
                          <option value="suite">Castle Suite</option>
                          <option value="presidential">Presidential Suite</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!isOverlayInteractive}
                      className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg bg-white py-3 text-xs font-semibold uppercase tracking-wider text-coffee transition-all hover:bg-alabaster active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer disabled:opacity-50"
                    >
                      <span>Check availability</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </form>

                  <div className="mt-3 text-center">
                    <a
                      href="https://wa.me/914842612233?text=Hello%20Airlink%20Castle%2C%20I%20would%20like%20to%20inquire%20about%20a%20reservation."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs text-white/70 hover:text-white transition-colors underline underline-offset-4"
                    >
                      Or message us on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
