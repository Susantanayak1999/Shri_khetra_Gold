import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Quote,
  MapPin,
  FlaskConical,
  Camera,
  MessageCircle,
  Leaf,
  CheckCircle2,
  Package,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import { SITE } from "../data/siteData";

/* ------------------------------------------------------------------
   PHOTOS: real images from /public/images/
------------------------------------------------------------------- */
const OWNER_IMAGE = "/images/Founder_Image.webp";

const timelineEvents = [
  {
    year: "2026",
    title: "Finding the Right Turmeric",
    subtitle: "The Beginning",
    description:
      "We wanted turmeric we could trust. So we went to Kandhamal, Odisha, a region known for its turmeric, and bought through a local cooperative. The turmeric is ground in small batches at a local mill.",
    image: "/images/1st_image.webp",
  },
  {
    year: "2026",
    title: "Our First Batch",
    subtitle: "The Launch",
    description:
      "Shrikhetra Gold Masala launched with Kandhamal Haldi. Our first batch, SGM-HAL-001, was tested at Kalyani Laboratories, Bhubaneswar, and passed FSSAI quality parameters. Every pouch carries its batch number, so you can match it to its lab report.",
    image: "/images/process+lunch.webp",
  },
];

const farmToPacketSteps = [
  {
    step: "01",
    title: "Direct Farm Sourcing",
    text: "Direct sourcing from farmers in Kandhamal, Odisha.",
    icon: Leaf,
  },
  {
    step: "02",
    title: "Careful Selection",
    text: "Hand-picked, quality-checked raw spices.",
    icon: CheckCircle2,
  },
  {
    step: "03",
    title: "Traditional Grinding",
    text: "Traditional grinding — no shortcuts.",
    icon: ShieldCheck,
  },
  {
    step: "04",
    title: "Seal-Fresh Delivery",
    text: "Hygienic packaging, seal-fresh delivery.",
    icon: Package,
  },
];

const galleryImages = [];

const cardEase = [0.22, 1, 0.36, 1];

export default function Story() {
  const prefersReducedMotion = useReducedMotion();
  const [ownerImgError, setOwnerImgError] = useState(false);

  const whatsappNumber = SITE?.whatsapp || "";
  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Namaste Shrikhetra Gold Masala! I would like to order Kandhamal Haldi."
      )}`
    : "/contact";

  return (
    <div className="bg-cream min-h-screen relative overflow-hidden">
      {/* Ambient breathing background glow */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gold/10 rounded-full blur-[120px] pointer-events-none"
      />

      {/* ---------------- HERO ---------------- */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 overflow-hidden border-b border-forest/5">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-forest/10 text-xs font-semibold tracking-[0.2em] text-forest uppercase mb-6 shadow-sm">
              <Sparkles size={14} className="text-gold" /> The Shrikhetra Story
            </span>

            <h1 className="heading-xl text-forest max-w-4xl mx-auto leading-[1.1]">
              Kandhamal Haldi. <br className="hidden sm:block" />
              A <span className="italic text-gold">lab report</span> you can read.
            </h1>

            <p className="mt-6 text-lg md:text-xl text-charcoal/70 max-w-2xl mx-auto font-light leading-relaxed">
              Founded by <strong className="font-semibold text-forest">Lucky Singh</strong> in
              Kendrapara, Odisha. Shrikhetra Gold Masala started with one question: why is it so
              hard to find spices you can trust? We are starting with Kandhamal Haldi.
            </p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-forest/80 font-medium"
            >
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gold" /> Kendrapara, Odisha
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-forest/20" />
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-gold" /> FSSAI Registered
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-forest/20" />
              <div className="flex items-center gap-2">
                <FlaskConical size={16} className="text-gold" /> Batch lab tested at Kalyani
                Laboratories
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* ---------------- TIMELINE ---------------- */}
      <section className="py-24 px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="heading-lg text-forest">The Journey So Far</h2>
              <div className="w-16 h-0.5 bg-gold mx-auto mt-4 rounded-full" />
            </div>
          </ScrollReveal>

          <div className="space-y-24 md:space-y-32">
            {timelineEvents.map((event, index) => (
              <ScrollReveal key={event.title} delay={0.1}>
                <div
                  className={`flex flex-col md:flex-row items-center gap-10 md:gap-16 ${
                    index % 2 !== 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="w-full md:w-1/2">
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                      transition={{ duration: 0.35, ease: cardEase }}
                      className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group bg-forest border border-gold/20"
                    >
                      {event.image ? (
                        <>
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent opacity-85" />
                        </>
                      ) : (
                        <>
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 opacity-10"
                            style={{
                              backgroundImage:
                                "radial-gradient(circle at 1px 1px, #d4af37 1px, transparent 0)",
                              backgroundSize: "22px 22px",
                            }}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute -right-16 -top-16 w-64 h-64 rounded-full border border-gold/20"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute -right-8 -top-8 w-44 h-44 rounded-full border border-gold/15"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="font-playfair text-7xl font-bold text-gold/15 select-none">
                              {event.year}
                            </span>
                          </div>
                        </>
                      )}

                      <div className="absolute bottom-6 left-6 text-cream">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold block mb-1">
                          {event.subtitle}
                        </span>
                        <span className="text-3xl font-playfair font-bold">{event.year}</span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="w-full md:w-1/2 space-y-5">
                    <span className="text-gold font-mono text-sm tracking-wider uppercase font-semibold">
                      {event.subtitle}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-playfair font-bold text-forest">
                      {event.title}
                    </h3>
                    <p className="text-charcoal/75 text-base md:text-lg leading-relaxed font-light">
                      {event.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- GALLERY (only with real photos) ---------------- */}
      {galleryImages.length > 0 && (
        <section className="py-20 px-4 sm:px-6 bg-white border-y border-forest/5 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-forest/60 uppercase mb-2">
                    <Camera size={14} className="text-gold" /> Behind the Scenes
                  </span>
                  <h2 className="heading-lg text-forest">From Kandhamal to Your Kitchen</h2>
                </div>
                <p className="text-charcoal/60 max-w-md text-sm md:text-base">
                  Photos from our work: buying the turmeric, grinding it, packing it, and sending
                  it for testing.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {galleryImages.map((img, idx) => (
                <ScrollReveal key={img.src} delay={idx * 0.1}>
                  <div className="group relative aspect-square rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {img.caption && (
                      <div className="absolute inset-0 bg-forest/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <span className="text-cream font-playfair italic text-lg border-b border-gold pb-1">
                          {img.caption}
                        </span>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- FROM FARM TO PACKET ---------------- */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="bg-forest text-cream rounded-[2.5rem] p-8 sm:p-12 lg:p-14 border border-gold/40 shadow-2xl relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.07] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none"
              />

              <div className="relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/20 text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                    <Leaf size={14} /> From Farm to Packet
                  </span>
                  <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-cream">
                    Our 4-Step Process
                  </h2>
                  <p className="text-cream/80 text-sm sm:text-base mt-3 font-light">
                    From the fields of Kandhamal to your kitchen — how every pouch is made.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {farmToPacketSteps.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.step}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                        transition={{ duration: 0.5, delay: idx * 0.1, ease: cardEase }}
                        className="bg-white/[0.06] backdrop-blur-sm border border-gold/25 hover:border-gold/60 rounded-2xl p-6 flex flex-col justify-between transition-colors duration-300"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <span className="w-9 h-9 rounded-xl bg-gold text-forest font-bold text-sm flex items-center justify-center shadow-md">
                              {item.step}
                            </span>
                            <Icon size={18} className="text-gold/80" />
                          </div>
                          <h3 className="font-playfair text-lg font-bold text-cream mb-2">
                            {item.title}
                          </h3>
                          <p className="text-sm text-cream/80 leading-relaxed font-light">
                            {item.text}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-center font-playfair italic text-gold text-base sm:text-lg mt-10 max-w-2xl mx-auto"
                >
                  “At every step, there is only one goal — bringing purity and authentic taste to
                  your home.”
                </motion.p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ---------------- FOUNDER / OWNER SPOTLIGHT & QUOTE ---------------- */}
      <section className="py-16 px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-xl border border-gold/25 overflow-hidden"
            >
              {/* Subtle corner glow */}
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-24 w-72 h-72 bg-gold/10 rounded-full blur-3xl pointer-events-none"
              />
              <Quote
                size={80}
                className="absolute top-6 right-8 text-gold/15 pointer-events-none"
              />

              <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
                {/* Owner Image — full uncropped poster with layered gold border */}
                <div className="md:col-span-6 flex justify-center">
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, ease: cardEase }}
                    className="relative w-full max-w-[460px] p-2 rounded-[1.75rem] bg-gradient-to-br from-gold/60 via-cream to-forest/40 shadow-2xl group"
                  >
                    <div className="relative rounded-[1.35rem] overflow-hidden border-2 border-gold/70 bg-forest-dark">
                      {!ownerImgError && OWNER_IMAGE ? (
                        <img
                          src={OWNER_IMAGE}
                          alt="Lucky Singh — Founder, Shrikhetra Gold Masala"
                          onError={() => setOwnerImgError(true)}
                          className="w-full h-auto block object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="py-20 text-center">
                          <span className="font-playfair text-6xl font-bold text-gold block">
                            LS
                          </span>
                          <span className="text-xs uppercase tracking-widest text-cream/70 mt-2 block">
                            Founder
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Quote & Owner Details */}
                <div className="md:col-span-6 text-center md:text-left">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-4">
                    <Sparkles size={13} className="text-gold" /> Meet the Founder
                  </span>
                  <p className="font-playfair text-xl sm:text-2xl lg:text-3xl text-forest leading-snug italic mb-6">
                    “I started with a simple question: why is it so hard to find spices you can
                    actually trust? Shrikhetra Gold Masala is my answer. One ingredient, nothing
                    added, and a lab report you can read yourself.”
                  </p>
                  <div className="pt-4 border-t border-forest/10 inline-block md:block">
                    <h4 className="text-xl font-bold text-forest">Lucky Singh</h4>
                    <p className="text-sm text-charcoal/60 font-medium tracking-wide mt-0.5">
                      Founder, Shrikhetra Gold Masala • Kendrapara, Odisha
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="heading-lg text-forest mb-6">Try It Yourself</h2>
            <p className="text-charcoal/70 mb-8 max-w-xl mx-auto">
              Order Kandhamal Haldi, check the batch number on your pouch, and match it with the
              lab report on our website.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <motion.a
                href={whatsappLink}
                target={whatsappNumber ? "_blank" : undefined}
                rel={whatsappNumber ? "noopener noreferrer" : undefined}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="btn-primary inline-flex items-center gap-2 px-8 py-4 shadow-xl shadow-forest/20 hover:shadow-forest/30"
              >
                <MessageCircle size={18} />
                <span>Order on WhatsApp</span>
              </motion.a>
              <Link
                to="/quality"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-forest/20 text-forest text-sm font-semibold hover:bg-forest/5 transition-all"
              >
                <span>See the Lab Report</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
