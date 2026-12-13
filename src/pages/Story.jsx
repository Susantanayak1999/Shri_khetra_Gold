import { Link } from "react-router-dom";
import { Sparkles, ShieldCheck, ArrowRight, Quote, MapPin, FlaskConical, Camera, MessageCircle } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import { SITE } from "../data/siteData";

/* ------------------------------------------------------------------
   PHOTOS: add YOUR real photos here (put files in /public/images/).
   - Timeline: set `image` to a path like "/images/kandhamal-buying.jpg".
     While it is empty, a plain colour panel with the year is shown.
   - Gallery: add { src, alt } items. While the list is empty, the whole
     "Behind the Scenes" section is hidden (so no stock photo is ever
     shown as "our work").
------------------------------------------------------------------- */
const timelineEvents = [
  {
    year: "2026",
    title: "Finding the Right Turmeric",
    subtitle: "The Beginning",
    description:
      "We wanted turmeric we could trust. So we went to Kandhamal, Odisha, a region known for its turmeric, and bought through a local cooperative. The turmeric is ground in small batches at a local mill.",
    image: "" // e.g. "/images/kandhamal-turmeric.jpg"
  },
  {
    year: "2026",
    title: "Our First Batch",
    subtitle: "The Launch",
    description:
      "Shrikhetra Gold Masala launched with Kandhamal Haldi. Our first batch, SGM-HAL-001, was tested at Kalyani Laboratories, Bhubaneswar, and passed FSSAI quality parameters. Every pouch carries its batch number, so you can match it to its lab report.",
    image: "" // e.g. "/images/first-batch-pouch.jpg"
  }
];

const galleryImages = [
  // { src: "/images/buying-turmeric.jpg", alt: "Buying turmeric in Kandhamal", caption: "Buying" },
  // { src: "/images/grinding.jpg", alt: "Turmeric being ground at the local mill", caption: "Grinding" },
  // { src: "/images/packing.jpg", alt: "Packing pouches in Kendrapara", caption: "Packing" },
  // { src: "/images/sample-for-testing.jpg", alt: "Sample sent for lab testing", caption: "Testing" }
];

export default function Story() {
  const whatsappLink = `https://wa.me/${SITE?.whatsapp}?text=${encodeURIComponent(
    "Namaste Shrikhetra Gold Masala! I would like to order Kandhamal Haldi."
  )}`;

  return (
    <div className="bg-cream min-h-screen relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gold/10 rounded-full blur-[120px] pointer-events-none" />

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
              Founded by <strong className="font-semibold text-forest">Lucky Singh</strong> in Kendrapara,
              Odisha. Shrikhetra Gold Masala started with one question: why is it so hard to find spices you
              can trust? We are starting with Kandhamal Haldi.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-forest/80 font-medium">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gold" /> Kendrapara, Odisha
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-forest/20" />
              {/* Keep this badge only once the real FSSAI number is in the footer */}
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-gold" /> FSSAI Registered
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-forest/20" />
              <div className="flex items-center gap-2">
                <FlaskConical size={16} className="text-gold" /> Batch lab tested at Kalyani Laboratories
              </div>
            </div>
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
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group bg-forest-dark">
                      {event.image && (
                        <>
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent opacity-80" />
                        </>
                      )}
                      <div className="absolute bottom-6 left-6 text-cream">
                        <span className="text-3xl font-playfair font-bold">{event.year}</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 space-y-5">
                    <span className="text-gold font-mono text-sm tracking-wider uppercase font-semibold">
                      {event.subtitle}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-playfair font-bold text-forest">{event.title}</h3>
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
                  Photos from our work: buying the turmeric, grinding it, packing it, and sending it for testing.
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

      {/* ---------------- FOUNDER QUOTE ---------------- */}
      <section className="py-24 px-4 sm:px-6 relative">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="relative bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-forest/5 text-center">
              <Quote size={64} className="absolute top-8 left-8 text-gold/10 rotate-180" />
              <div className="relative z-10">
                <p className="font-playfair text-2xl md:text-3xl lg:text-4xl text-forest leading-snug italic mb-10">
                  "I started with a simple question: why is it so hard to find spices you can actually trust?
                  Shrikhetra Gold Masala is my answer. One ingredient, nothing added, and a lab report you can
                  read yourself."
                </p>
                <div className="flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-forest text-gold flex items-center justify-center font-playfair text-2xl font-bold border-4 border-cream shadow-md mb-4">
                    LS
                  </div>
                  <h4 className="text-lg font-bold text-forest">Lucky Singh</h4>
                  <p className="text-sm text-charcoal/60 font-medium tracking-wide">
                    Founder, Shrikhetra Gold Masala
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="heading-lg text-forest mb-6">Try It Yourself</h2>
            <p className="text-charcoal/70 mb-8 max-w-xl mx-auto">
              Order Kandhamal Haldi, check the batch number on your pouch, and match it with the lab report on
              our website.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 px-8 py-4 shadow-xl shadow-forest/20 hover:shadow-forest/30"
              >
                <MessageCircle size={18} />
                <span>Order on WhatsApp</span>
              </a>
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
