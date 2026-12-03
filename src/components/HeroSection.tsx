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
import { HOTEL_INFO, ROOMS_DATA } from "@/data/content";

/* ─── Constants ─────────────────────────────────────────────────────────────── */
const POSTER_SRC = "/img/about/01.webp";

/**
 * Scroll milestones, as fractions of the hero's scroll distance.
 * The card finishes expanding at CARD_END; the headline + booking card fade in
 * between OVERLAY_START and OVERLAY_END and become usable at INTERACTIVE_AT.
 */
const CARD_END = 0.6;
const OVERLAY_START = 0.5;
const OVERLAY_END = 0.78;
const INTERACTIVE_AT = 0.62;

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

const DATE_LABEL = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

/** "2026-11-22" -> "Sun, 22 Nov" */
function formatDateLabel(dateStr: string): string {
  if (!dateStr) return "Select date";
  return DATE_LABEL.format(new Date(dateStr + "T00:00:00"));
}

function nightsBetween(from: string, to: string): number {
  if (!from || !to) return 0;
  const ms = new Date(to + "T00:00:00").getTime() - new Date(from + "T00:00:00").getTime();
  return Math.max(0, Math.round(ms / 86_400_000));
}

/* ─── Date field: readable label on top of a native date input ─────────────── */
function DateField({
  id,
  label,
  value,
  min,
  disabled,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  min?: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs uppercase tracking-wider text-white/70 mb-1.5"
      >
        {label}
      </label>
      <div className="relative rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 transition-colors focus-within:border-white focus-within:ring-1 focus-within:ring-white hover:bg-white/15">
        <span aria-hidden="true" className="block font-display text-lg font-semibold leading-tight text-white">
          {formatDateLabel(value)}
        </span>
        {/* The native input sits invisibly on top so taps/clicks open the system picker. */}
        <input
          id={id}
          type="date"
          value={value}
          min={min || undefined}
          onChange={(e) => onChange(e.target.value)}
          onClick={(e) => {
            try {
              e.currentTarget.showPicker?.();
            } catch {
              /* showPicker throws if not allowed; the native control still works. */
            }
          }}
          disabled={disabled}
          required
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default"
        />
      </div>
    </div>
  );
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
  const handleCheckinChange = (newCheckin: string) => {
    setCheckin(newCheckin);
    if (!checkout || checkout <= newCheckin) {
      setCheckout(addDays(newCheckin, 1));
    }
  };

  /* Form submission */
  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams({ checkin, checkout, adults });
    if (room !== "any") params.set("room", room);
    router.push(`/booking?${params.toString()}`);
  };

  /* "Check availability" on the first screen: glide down to the booking card. */
  const scrollToBooking = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const top =
      section.getBoundingClientRect().top +
      window.scrollY +
      (section.offsetHeight - window.innerHeight) * (OVERLAY_END + 0.04);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: { duration?: number }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(top, { duration: 1.6 });
    else window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
  }, [prefersReduced]);

  /* ── Scroll-driven transformations ── */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  /* Text separation & fading */
  const airlinkX       = useTransform(scrollYProgress, [0, 0.4], ["0%", "-40vw"]);
  const castleX        = useTransform(scrollYProgress, [0, 0.4], ["0%", "40vw"]);
  const airlinkYMobile = useTransform(scrollYProgress, [0, 0.4], ["0%", "-30vh"]);
  const castleYMobile  = useTransform(scrollYProgress, [0, 0.4], ["0%", "30vh"]);
  const textOpacity    = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const introOpacity   = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const introY         = useTransform(scrollYProgress, [0, 0.12], [0, 16]);

  /*
   * Video card expansion. The start size comes from CSS variables (set per
   * breakpoint below) so the card always matches the spacer between the words,
   * and --card-p (0 -> 1) blends it to full screen.
   */
  const cardProgress = useTransform(scrollYProgress, [0, CARD_END], [0, 1]);
  const cardRadius   = useTransform(scrollYProgress, [0, CARD_END - 0.08], [14, 0]);

  /* Cinematic overlay & booking card when full bleed */
  const scrimOpacity   = useTransform(scrollYProgress, [0.35, CARD_END], [0, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [OVERLAY_START, OVERLAY_END], [0, 1]);
  const overlayY       = useTransform(scrollYProgress, [OVERLAY_START, OVERLAY_END], [35, 0]);

  /* State to control interactivity safely without SSR hydration mismatch */
  const [isOverlayInteractive, setIsOverlayInteractive] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setIsOverlayInteractive(latest >= INTERACTIVE_AT);
  });

  const interactive = isOverlayInteractive || !!prefersReduced;
  const minCheckout = checkin ? addDays(checkin, 1) : "";
  const nights      = nightsBetween(checkin, checkout);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero — Hotel Airlink Castle"
      className={`relative w-full bg-white text-coffee select-none ${
        prefersReduced ? "h-[100svh]" : "h-[170vh]"
      }`}
    >
      {/* ── Sticky Viewport Window ── */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">

        {/* ── Center Stage: Desktop side-by-side & Mobile Top/Bottom ── */}
        {!prefersReduced && (
          <div className="relative z-10 w-full flex items-center justify-center px-4 sm:px-8">

            {/* Desktop Composition: Airlink [ The Video Card ] Castle */}
            <div className="relative w-full max-w-[1680px] hidden md:flex items-center justify-center">
              <motion.span
                style={{ fontWeight: 600, letterSpacing: "0.02em", x: airlinkX, opacity: textOpacity }}
                className="font-display select-none text-coffee uppercase whitespace-nowrap text-[clamp(2.5rem,7.8vw,10.2rem)] leading-none text-right flex-1"
              >
                Airlink
              </motion.span>

              {/* Invisible structural spacer keeping natural gap for the video */}
              <div className="w-[clamp(140px,28vw,460px)] aspect-[16/10] invisible flex-shrink-0" />

              <motion.span
                style={{ fontWeight: 600, letterSpacing: "0.02em", x: castleX, opacity: textOpacity }}
                className="font-display select-none text-coffee uppercase whitespace-nowrap text-[clamp(2.5rem,7.8vw,10.2rem)] leading-none text-left flex-1"
              >
                Castle
              </motion.span>
            </div>

            {/* Mobile Composition: Airlink on TOP of video, Castle on BOTTOM of video */}
            <div className="relative w-full flex md:hidden flex-col items-center justify-center gap-3">
              <motion.span
                style={{ fontWeight: 600, letterSpacing: "0.02em", y: airlinkYMobile, opacity: textOpacity }}
                className="font-display select-none text-coffee uppercase whitespace-nowrap text-[clamp(2.6rem,13vw,4.2rem)] leading-none text-center"
              >
                Airlink
              </motion.span>

              {/* Invisible spacer matching initial mobile video footprint */}
              <div className="w-[clamp(240px,78vw,340px)] aspect-[16/10] invisible flex-shrink-0" />

              <motion.span
                style={{ fontWeight: 600, letterSpacing: "0.02em", y: castleYMobile, opacity: textOpacity }}
                className="font-display select-none text-coffee uppercase whitespace-nowrap text-[clamp(2.6rem,13vw,4.2rem)] leading-none text-center"
              >
                Castle
              </motion.span>
            </div>
          </div>
        )}

        {/* ── The Cinematic Video Card ── */}
        <motion.div
          style={
            prefersReduced
              ? { width: "100%", height: "100%", borderRadius: 0 }
              : ({ "--card-p": cardProgress, borderRadius: cardRadius } as unknown as React.CSSProperties)
          }
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-xl bg-coffee border border-coffee/15 z-0 ${
            prefersReduced
              ? ""
              : [
                  // Start size = the spacer between the words (78vw on phones, 28vw from md up), 16:10.
                  "[--card-w0:clamp(240px,78vw,340px)] md:[--card-w0:clamp(140px,28vw,460px)]",
                  "[--card-h0:calc(var(--card-w0)*0.625)]",
                  "w-[calc(var(--card-w0)_+_(100%_-_var(--card-w0))_*_var(--card-p,0))]",
                  "h-[calc(var(--card-h0)_+_(100%_-_var(--card-h0))_*_var(--card-p,0))]",
                ].join(" ")
          }`}
        >
          {!videoError && (
            <video
              ref={videoRef}
              poster={POSTER_SRC}
              autoPlay={!prefersReduced}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              onCanPlayThrough={handleCanPlay}
              onLoadedData={handleCanPlay}
              onError={handleError}
              className="w-full h-full object-cover transition-opacity duration-700"
              style={{ opacity: videoReady ? 1 : 0.85 }}
            >
              {/* Phones get a lighter 540p encode (~2.6 MB); larger screens a 900p one (~4.3 MB). */}
              <source src="/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
              <source src="/hero.mp4" type="video/mp4" />
            </video>
          )}

          {/* Warm espresso scrim that deepens as the video covers the screen */}
          <motion.div
            style={prefersReduced ? { opacity: 1 } : { opacity: scrimOpacity }}
            className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/45 to-espresso/25 pointer-events-none"
          />

          {/* Pause / Play micro control: top-right below the nav on phones (clear of the form), bottom-right from md up */}
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause ambient video" : "Play ambient video"}
            className="absolute right-4 top-[calc(var(--nav-h)+12px)] md:top-auto md:bottom-4 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white/90 backdrop-blur-md transition-all hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
          </button>
        </motion.div>

        {/* ── First-screen intro: who we are + a direct route to booking ── */}
        {!prefersReduced && (
          <motion.div
            style={{ opacity: introOpacity, y: introY }}
            className="absolute inset-x-0 bottom-[5.5rem] sm:bottom-28 z-20 flex flex-col items-center gap-4 px-6 text-center"
          >
            <p className="m-0 max-w-md text-sm sm:text-[0.9375rem] text-coffee/70">
              A private luxury hotel on Airport Road, Nedumbassery&nbsp;·&nbsp;Kochi
            </p>
            <button type="button" onClick={scrollToBooking} className="link-arrow cursor-pointer">
              Check availability
              <span aria-hidden="true" className="arrow">→</span>
            </button>
          </motion.div>
        )}

        {/* ── Scroll cue (fades out as soon as the visitor starts scrolling) ── */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: introOpacity }}
            className="pointer-events-none absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-7"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-coffee/50">
              Scroll
            </span>
            <span className="relative block h-8 w-px overflow-hidden bg-coffee/15">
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
          style={prefersReduced ? {} : { opacity: overlayOpacity, y: overlayY }}
          className={`absolute inset-0 z-20 flex flex-col justify-end pb-6 sm:pb-12 lg:pb-16 ${
            interactive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div
            className="mx-auto w-full max-w-[1680px]"
            style={{ padding: "0 clamp(20px,4vw,64px)" }}
          >
            <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">

              {/* Left headline */}
              <div className="max-w-[720px]">
                <span className="eyebrow mb-3 sm:mb-4 text-gold-light">Nedumbassery · Kochi</span>
                <h1
                  className="text-[clamp(2.4rem,5.2vw,5rem)] text-white font-semibold leading-[1.02] tracking-[-0.01em] mb-3 sm:mb-5"
                >
                  A private <em className="text-gold-light">sanctuary</em>, made for rest.
                </h1>
                <p
                  className="hidden sm:block text-white/85 text-[clamp(0.95rem,1.15vw,1.125rem)] font-normal leading-[1.65] tracking-[-0.01em] max-w-[560px]"
                >
                  Fifty-four guest rooms, five dining experiences, and a rooftop pool, crafted for serenity and independent luxury.
                </p>
              </div>

              {/* Right: Glass Dark Booking Card */}
              <div className="w-full lg:w-[480px]">
                <div
                  className="rounded-xl p-4 sm:p-6 text-white border border-white/20 shadow-2xl"
                  style={{
                    backgroundColor: "rgba(60,40,22,0.55)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                  }}
                >
                  <div className="flex items-center justify-between mb-3 sm:mb-4 pb-3 border-b border-white/10">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                      Plan your stay
                    </span>
                    <span className="text-xs text-gold-light" aria-live="polite">
                      {nights > 0 ? `${nights} ${nights === 1 ? "night" : "nights"}` : ""}
                    </span>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="flex flex-col gap-3 sm:gap-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <DateField
                        id="hero-checkin"
                        label="Check-in"
                        value={checkin}
                        min={minDate}
                        disabled={!interactive}
                        onChange={handleCheckinChange}
                      />
                      <DateField
                        id="hero-checkout"
                        label="Check-out"
                        value={checkout}
                        min={minCheckout}
                        disabled={!interactive}
                        onChange={setCheckout}
                      />
                    </div>

                    {/* Guests & room: hidden on phones to keep the card compact (editable on the booking page) */}
                    <div className="hidden sm:grid grid-cols-2 gap-3">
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
                          disabled={!interactive}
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
                          disabled={!interactive}
                          className="w-full rounded-lg bg-white/10 px-3 py-2.5 text-sm text-white border border-white/20 focus:outline-none focus:ring-1 focus:ring-white disabled:opacity-50 [&>option]:bg-coffee [&>option]:text-white"
                        >
                          <option value="any">No preference</option>
                          {ROOMS_DATA.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!interactive}
                      className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg bg-white py-3 text-xs font-semibold uppercase tracking-wider text-coffee transition-all hover:bg-alabaster active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer disabled:opacity-50"
                    >
                      <span>Check availability</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </form>

                  <div className="mt-3 flex items-center justify-center gap-2 text-xs text-white/60">
                    <span>Best rate guarantee</span>
                    <span aria-hidden="true" className="text-white/30">·</span>
                    <a
                      href={HOTEL_INFO.contact.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/75 hover:text-white transition-colors underline underline-offset-4"
                    >
                      Message us on WhatsApp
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
