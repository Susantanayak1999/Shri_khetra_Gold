import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Leaf,
  Mountain,
  ShieldCheck,
  Sprout,
  Palette,
} from "lucide-react";
import { useAdminData } from "../context/AdminDataContext";
import { useLanguage } from "../context/LanguageContext";

const HERO_BG_IMAGES = [
  "/images/kandhamal-hills.png",
  "/images/kandhamal-harvest.png",
  "/images/kandhamal-morning.png",
];

// One headline per background image so text and image change together.
const FALLBACK_SLIDES = [
  { title1: "The Golden Turmeric", title2: "of Kandhamal." },
  { title1: "Golden Haldi,", title2: "Rooted in Kandhamal." },
  { title1: "From Kandhamal's Soil", title2: "to Your Kitchen." },
];

const ROTATE_MS = 5500;

export default function Hero() {
  const { t } = useLanguage();
  const { site, labReport, heroImage } = useAdminData() || {};
  const reduceMotion = useReducedMotion();

  const [tick, setTick] = useState(0);
  const [failedBgs, setFailedBgs] = useState({});

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setTick((prev) => prev + 1), ROTATE_MS);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  const customOk = Boolean(heroImage) && !failedBgs[heroImage];
  const bgImages = customOk ? [heroImage] : HERO_BG_IMAGES;

  const available = bgImages.filter((src) => !failedBgs[src]);
  const activeSrc = available.length ? available[tick % available.length] : null;

  const slides =
    Array.isArray(t?.hero?.slides) && t.hero.slides.length
      ? t.hero.slides
      : FALLBACK_SLIDES;

  const pairedIndex =
    bgImages.length > 1 && activeSrc ? bgImages.indexOf(activeSrc) : tick;
  const slideIndex = pairedIndex % slides.length;
  const slide = slides[slideIndex];

  const orderLink = `https://wa.me/${site?.whatsapp || ""}?text=${encodeURIComponent(
    "Namaste! I would like to order Kandhamal Haldi."
  )}`;

  const trustBadges = [
    { icon: FlaskConical, label: t?.hero?.badge1 || "Lab Tested Batch" },
    { icon: Mountain, label: t?.hero?.badge2 || "Kandhamal Sourced" },
    { icon: Sprout, label: t?.hero?.badge3 || "Turmeric Only" },
    { icon: Palette, label: t?.hero?.badge4 || "No Added Colour" },
  ];

  const rawFssai = typeof site?.fssai === "string" ? site.fssai.trim() : "";
  const fssaiNumber =
    rawFssai &&
    !rawFssai.toLowerCase().includes("to be updated") &&
    !rawFssai.includes("___")
      ? rawFssai
      : null;

  const bottomStrip = [
    {
      icon: Leaf,
      line1: t?.hero?.tested || "Lab Tested",
      line2: t?.hero?.batch || `Batch ${labReport?.batch || "SGM-HAL-001"}`,
    },
    {
      icon: CheckCircle2,
      line1: "Passes FSSAI",
      line2: "Quality Parameters",
    },
    {
      icon: ShieldCheck,
      line1: "Kandhamal",
      line2: "Sourced Haldi",
    },
    fssaiNumber
      ? { icon: FlaskConical, line1: "FSSAI Reg. No.", line2: fssaiNumber }
      : {
          icon: FlaskConical,
          line1: t?.hero?.lab || "Kalyani Labs",
          line2: "Batch Report",
        },
  ];

  return (
    <section className="relative bg-cream overflow-hidden lg:h-[calc(100vh-112px)] lg:min-h-[540px] lg:max-h-[800px] flex flex-col justify-between">
      {/* Crossfading Kandhamal hills + pouch + wooden table scenes */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {bgImages.map((src) =>
          failedBgs[src] ? null : (
            <img
              key={src}
              src={src}
              alt=""
              onError={() => setFailedBgs((prev) => ({ ...prev, [src]: true }))}
              className={`absolute inset-0 w-full h-full object-cover object-[74%_bottom] md:object-right-bottom transition-opacity duration-[1800ms] ease-in-out ${
                src === activeSrc ? "opacity-100" : "opacity-0"
              }`}
            />
          )
        )}

        {/* Mobile top-to-bottom cream fade */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, #FAF6EA 0%, rgba(250, 246, 234, 0.97) 46%, rgba(250, 246, 234, 0.72) 64%, rgba(250, 246, 234, 0) 84%)",
          }}
        />

        {/* Desktop left-to-right cream fade */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #FAF6EA 0%, rgba(250, 246, 234, 0.97) 34%, rgba(250, 246, 234, 0.50) 50%, rgba(250, 246, 234, 0) 68%)",
          }}
        />

        {/* Top-edge cream fade under navbar */}
        <div
          className="absolute inset-x-0 top-0 h-20"
          style={{
            background:
              "linear-gradient(180deg, #FAF6EA 0%, rgba(250, 246, 234, 0) 100%)",
          }}
        />
      </div>

      {/* Circular seal in the upper-right sky */}
      <div
        aria-hidden="true"
        className="hidden sm:flex absolute top-6 right-6 lg:top-8 lg:right-14 z-20 w-24 h-24 rounded-full border border-forest/55 bg-cream/45 backdrop-blur-[1px] items-center justify-center p-1.5"
      >
        <div className="w-full h-full rounded-full border border-forest/35 flex flex-col items-center justify-center text-center px-1">
          <Leaf size={14} className="text-forest mb-0.5" />
          <span className="text-[7.5px] font-bold uppercase tracking-[0.14em] text-forest leading-tight">
            Kandhamal
            <br />
            Haldi
          </span>
          <span className="text-[6.5px] font-medium tracking-wider text-forest/80 mt-0.5 uppercase">
            Small Batch
          </span>
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="container-max px-5 sm:px-10 lg:px-14 pt-6 sm:pt-8 pb-0 relative z-10 flex-1 flex items-end">
        <div className="grid md:grid-cols-12 gap-4 md:gap-6 items-end w-full">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 lg:col-span-6 text-center md:text-left pb-2 sm:pb-6 lg:pb-8"
          >
            <p className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-forest/80 mb-2">
              {t?.hero?.top || "Kandhamal · Odisha"}
            </p>

            <h1
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-[2rem] sm:text-4xl lg:text-[2.75rem] xl:text-[3.1rem] font-bold leading-[1.1] tracking-[-0.02em] text-forest"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={slideIndex}
                  className="block min-h-[2.3em]"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  {slide.title1}
                  <br />
                  <span className="text-garam">{slide.title2}</span>
                </motion.span>
              </AnimatePresence>
            </h1>

            <div className="my-3.5 flex items-center justify-center md:justify-start gap-3 max-w-[240px] sm:max-w-[280px] mx-auto md:mx-0">
              <span className="h-px flex-1 bg-forest/25" />
              <svg
                width="20"
                height="16"
                viewBox="0 0 24 20"
                fill="none"
                className="text-forest shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M12 18V5M12 5C12 5 9 2 6 3C6 6 9 9 12 8M12 5C12 5 15 2 18 3C18 6 15 9 12 8M12 12C12 12 7 10 4 12C5 15 9 16 12 14M12 12C12 12 17 10 20 12C19 15 15 16 12 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="h-px flex-1 bg-forest/25" />
            </div>

            <p className="text-[13.5px] sm:text-[15px] text-charcoal/85 max-w-[350px] sm:max-w-[390px] mx-auto md:mx-0 leading-relaxed">
              {t?.hero?.desc || "Small batch. Single ingredient. Lab tested."}
            </p>

            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4">
              <a
                href={orderLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-2.5 rounded-full bg-forest hover:bg-forest-dark text-cream text-xs font-semibold tracking-[0.12em] uppercase transition-all shadow-sm"
              >
                <span>{t?.hero?.btnOrder || "Order on WhatsApp"}</span>
                <ArrowRight size={15} />
              </a>

              <Link
                to="/quality"
                className="text-xs font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-dark underline underline-offset-4 decoration-gold/70 transition-colors"
              >
                {t?.hero?.btnLab || "View Lab Report"}
              </Link>
            </div>

            <div className="mt-5 sm:mt-6 grid grid-cols-4 gap-2 sm:gap-3 max-w-[360px] sm:max-w-[380px] mx-auto md:mx-0">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1.5">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-forest/45 bg-cream/95 flex items-center justify-center shadow-2xs">
                    <Icon size={17} strokeWidth={1.5} className="text-forest" />
                  </div>
                  <span className="text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.05em] text-charcoal leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="md:hidden h-56 sm:h-64" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom Forest Green Trust Bar */}
      <div className="relative z-10 bg-forest text-cream shrink-0">
        <div className="container-max px-5 sm:px-10 lg:px-14 py-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-0 md:divide-x md:divide-cream/20">
            {bottomStrip.map(({ icon: Icon, line1, line2 }) => (
              <div
                key={line1}
                className="flex items-center justify-start md:justify-center gap-2.5 md:px-5"
              >
                <Icon size={20} strokeWidth={1.4} className="text-gold shrink-0" />
                <div className="leading-[1.25]">
                  <p className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.08em] uppercase text-cream">
                    {line1}
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.08em] uppercase text-cream/80">
                    {line2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}