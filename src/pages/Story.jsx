import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Quote,
  MapPin,
  FlaskConical,
  Camera
} from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

export default function Story() {
  const [compareMode, setCompareMode] = useState("shrikhetra");

  const timelineEvents = [
    {
      year: "2024",
      title: "The Awakening",
      subtitle: "A vision born in the kitchen",
      description: "Frustrated by the scentless, artificially colored powders lining supermarket shelves, founder Lucky Singh set out to find the real thing. The vision was simple: source pure, unadulterated turmeric directly from the soil and bring it to modern kitchens without stripping its natural soul.",
      image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80",
    },
    {
      year: "2025",
      title: "Ground Execution",
      subtitle: "Sourcing from Kandhamal",
      description: "We bypassed traditional broker networks to build direct partnerships with local farmers in the high-altitude plateaus of Kandhamal, Odisha. Small-batch milling began at local facilities in Kendrapara, ensuring the turmeric is handled with care, preserving its natural oils and earthy aroma.",
      image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80",
    },
    {
      year: "2026",
      title: "The Launch",
      subtitle: "Radical transparency",
      description: "Shrikhetra Gold Masala officially launched with our flagship Kandhamal Haldi. Every pouch now carries a specific batch number linking directly to our independent Kalyani Laboratories reports. We don't just sell spices; we deliver the pristine taste of Odisha with scientific proof and honest labeling.",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    }
  ];

  const comparisonData = [
    {
      parameter: "Milling Process",
      commercial: "High-speed industrial hammer mills generating extreme heat, which burns away delicate essential oils.",
      shrikhetra: "Small-batch milling at local facilities to preserve the natural volatile oils and rich aroma.",
    },
    {
      parameter: "Curcuminoid Levels",
      commercial: "Often artificially boosted with dyes or stripped of natural potency.",
      shrikhetra: "Naturally occurring 2.20% (FSSAI minimum is 2.0%), accurately stated on our packaging and lab report.",
    },
    {
      parameter: "Lab Verification",
      commercial: "Infrequent bulk checks with no batch traceability for the end consumer.",
      shrikhetra: "Every batch is tested for heavy metals and lead chromate by Kalyani Labs, with public PDF reports.",
    },
    {
      parameter: "Sourcing",
      commercial: "Broker auctions and unidentified blends from multiple states.",
      shrikhetra: "100% traceable sourcing directly from the GI-tagged region of Kandhamal, Odisha.",
    }
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <div className="bg-cream min-h-screen relative overflow-hidden">
      
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gold/10 rounded-full blur-[120px] pointer-events-none" />

      {/* 1. HERO SECTION: Brand & Founder */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 overflow-hidden border-b border-forest/5">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-forest/10 text-xs font-semibold tracking-[0.2em] text-forest uppercase mb-6 shadow-sm">
              <Sparkles size={14} className="text-gold" />
              The Shrikhetra Heritage
            </span>
            
            <h1 className="heading-xl text-forest max-w-4xl mx-auto leading-[1.1]">
              Authentic Spices. <br className="hidden sm:block" />
              <span className="italic text-gold">Uncompromised</span> Integrity.
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-charcoal/70 max-w-2xl mx-auto font-light leading-relaxed">
              Founded by <strong className="font-semibold text-forest">Lucky Singh</strong>, Shrikhetra Gold Masala was born from a refusal to accept adulterated supermarket spices. We are starting our journey with pure Kandhamal Haldi, with more spices coming soon.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-forest/80 font-medium">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gold" /> Kendrapara, Odisha
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-forest/20" />
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-gold" /> FSSAI Registered
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-forest/20" />
              <div className="flex items-center gap-2">
                <FlaskConical size={16} className="text-gold" /> Kalyani Lab Verified
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. TIMELINE SECTION */}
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
              <ScrollReveal key={event.year} delay={0.1}>
                <div className={`flex flex-col md:flex-row items-center gap-10 md:gap-16 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Image side */}
                  <div className="w-full md:w-1/2">
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group">
                      <img 
                        src={event.image} 
                        alt={event.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-6 left-6 text-cream">
                        <span className="text-3xl font-playfair font-bold">{event.year}</span>
                      </div>
                    </div>
                  </div>

                  {/* Text side */}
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

      {/* 3. VISUAL GALLERY SECTION (NEW) */}
      <section className="py-20 px-4 sm:px-6 bg-white border-y border-forest/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-forest/60 uppercase mb-2">
                  <Camera size={14} className="text-gold" /> 
                  Behind the Scenes
                </span>
                <h2 className="heading-lg text-forest">Visual Journey</h2>
              </div>
              <p className="text-charcoal/60 max-w-md text-sm md:text-base">
                From the raw, golden rhizomes of Kandhamal to the careful milling process, take a look at the uncompromised journey of our spices.
              </p>
            </div>
          </ScrollReveal>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((src, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="group relative aspect-[4/3] md:aspect-square rounded-2xl md:rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                  <img 
                    src={src} 
                    alt={`Gallery image ${idx + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-forest/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-cream font-playfair italic text-lg border-b border-gold pb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      Shrikhetra Process
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMPARISON SECTION */}
      <section className="py-24 px-4 sm:px-6 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="heading-lg text-cream">The Difference in the Details</h2>
              <p className="text-cream/70 mt-4 text-base md:text-lg max-w-2xl mx-auto font-light">
                See how our small-batch, honest approach compares to mass-market industrial spices.
              </p>
              
              <div className="mt-8 inline-flex p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <button
                  onClick={() => setCompareMode("commercial")}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    compareMode === "commercial"
                      ? "bg-rose-950/80 text-rose-200 shadow-sm"
                      : "text-cream/60 hover:text-cream"
                  }`}
                >
                  Industrial Spices
                </button>
                <button
                  onClick={() => setCompareMode("shrikhetra")}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    compareMode === "shrikhetra"
                      ? "bg-gold text-forest shadow-md font-bold"
                      : "text-cream/60 hover:text-cream"
                  }`}
                >
                  Shrikhetra Standard
                </button>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-4">
            {comparisonData.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:bg-white/10 transition-colors duration-300">
                  <div className="sm:w-1/3">
                    <h4 className="font-playfair text-xl font-bold text-cream">{item.parameter}</h4>
                  </div>
                  
                  <div className="sm:w-2/3">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={compareMode}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className={`flex items-start gap-4 p-4 rounded-xl border ${
                          compareMode === "commercial"
                            ? "bg-rose-950/30 border-rose-900/50"
                            : "bg-emerald-950/30 border-emerald-800/50"
                        }`}
                      >
                        {compareMode === "commercial" ? (
                          <XCircle size={20} className="text-rose-400 shrink-0 mt-0.5" />
                        ) : (
                          <CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" />
                        )}
                        <p className={`text-sm md:text-base leading-relaxed ${
                          compareMode === "commercial" ? "text-rose-100/90" : "text-emerald-50/90"
                        }`}>
                          {compareMode === "commercial" ? item.commercial : item.shrikhetra}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOUNDER QUOTE SECTION */}
      <section className="py-24 px-4 sm:px-6 relative">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="relative bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-forest/5 text-center">
              <Quote size={64} className="absolute top-8 left-8 text-gold/10 rotate-180" />
              
              <div className="relative z-10">
                <p className="font-playfair text-2xl md:text-3xl lg:text-4xl text-forest leading-snug italic mb-10">
                  "We started with a simple question: why is it so hard to find pure, honest spices? Shrikhetra is our answer. No shortcuts, no artificial colors, just the real taste of Odisha backed by lab reports."
                </p>
                
                <div className="flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-forest text-gold flex items-center justify-center font-playfair text-2xl font-bold border-4 border-cream shadow-md mb-4">
                    LS
                  </div>
                  <h4 className="text-lg font-bold text-forest">Lucky Singh</h4>
                  <p className="text-sm text-charcoal/60 font-medium tracking-wide">Founder & Owner</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="heading-lg text-forest mb-6">Experience the Difference</h2>
            <p className="text-charcoal/70 mb-8 max-w-xl mx-auto">
              Try our flagship Kandhamal Haldi and taste the uncompromised quality that rigorous testing and direct sourcing can deliver.
            </p>
            <Link
              to="/products"
              className="btn-primary inline-flex items-center gap-2 px-8 py-4 shadow-xl shadow-forest/20 hover:shadow-forest/30"
            >
              <span>Shop Our Turmeric</span>
              <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}