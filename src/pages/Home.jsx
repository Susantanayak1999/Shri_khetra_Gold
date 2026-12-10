import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  ShieldCheck, 
  Award, 
  Leaf, 
  ArrowRight, 
  Star, 
  Quote, 
  CheckCircle2, 
  Flame, 
  ThermometerSnowflake,
  Sun,
  PackageCheck,
  MapPin,
  Check
} from "lucide-react";
import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import ProductCard from "../components/ProductCard";
import ProcessSection from "../components/ProcessSection";
import LabSummary from "../components/LabSummary";
import FAQ from "../components/FAQ";
import ScrollReveal from "../components/ScrollReveal";
import { PRODUCTS, FEEDBACK } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  const [activeSpiceTab, setActiveSpiceTab] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Roots & Rhizomes", "Sun-Dried Pods", "Reserve Masalas"];

  const filteredProducts = selectedCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const sensoryFeatures = [
    {
      title: "Kandhamal Haldi (Turmeric)",
      latin: "Curcuma aromatica & longa",
      elevation: "1,100m Odisha Highlands",
      curcumin: "5.8% Active Curcumin",
      oil: "4.2% Volatile Turmerones",
      profile: "Warm earthy ginger, woody amber resin, golden floral sweetness with late balsamic resonance.",
      pairing: "Tadka daals, golden elixirs, slow brass pot braises, seasonal stews.",
      color: "#E5A813",
      tag: "Geographic Indication (GI) Certified",
      image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Guntur Sannam Mirchi",
      latin: "Capsicum annuum var. Sannam",
      elevation: "Krishna River Basin, AP",
      curcumin: "42,000 SHU Heat Index",
      oil: "Rich Natural Capsaicinoids",
      profile: "Smoky crimson sweetness, slow blooming crescendo heat, sun-cured skin.",
      pairing: "Rasam broths, dry meat roasts, tempering mustard oils, fiery Andhra chutneys.",
      color: "#D93829",
      tag: "Stemless Sun-Cured Pods",
      image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Maison Reserve Garam Masala",
      latin: "12 Wild Whole Spices",
      elevation: "Wayanad Rain Mist Estates",
      curcumin: "Cold Milled < 32°C",
      oil: "Zero Added Salt or Fillers",
      profile: "Tellicherry pepper bloom, green cardamom pod nectar, wild mace, and royal cinnamon bark aroma.",
      pairing: "Finishing Biryanis, game meats, charred paneer, spiced slow roasts.",
      color: "#C59B27",
      tag: "Small-Batch Granite Chakki",
      image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="relative overflow-hidden bg-cream min-h-screen text-charcoal">
      
      {/* 1. Hero & Trust */}
      <Hero />
      <TrustStrip />

      {/* 2. Featured Artisanal Harvest */}
      <section id="featured-harvest" className="section-pad relative overflow-hidden bg-cream">
        <div 
          aria-hidden="true" 
          className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none" 
        />
        <div 
          aria-hidden="true" 
          className="absolute top-1/2 -right-32 w-96 h-96 rounded-full bg-forest/5 blur-3xl pointer-events-none" 
        />

        <div className="container-max relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-3">
                <Sparkles size={13} className="text-gold" />
                {t.home.productsTitle}
              </span>
              <h2 className="heading-lg text-forest mt-1">
                {t.home.productsSub}
              </h2>
              <p className="text-charcoal/70 text-sm sm:text-base mt-2 max-w-xl mx-auto">
                Small-batch sovereign harvests sourced directly from certified heritage micro-estates. Unbleached, unblended, and lab-authenticated.
              </p>
            </div>
          </ScrollReveal>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto hide-scrollbar gap-2 sm:gap-3 mb-10 pb-2 px-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-forest text-cream shadow-md shadow-forest/20 scale-105"
                    : "bg-white text-charcoal/80 border border-forest/10 hover:border-gold/50 hover:bg-forest/5"
                }`}
              >
                {cat}
                {cat === "All" && ` (${PRODUCTS.length})`}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
            {filteredProducts.map((p, i) => (
              <ScrollReveal key={p.id || i} delay={i * 0.08}>
                <div className="h-full">
                  <ProductCard product={p} />
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 sm:mt-14 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-forest/15 text-forest hover:text-gold-dark hover:border-gold text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <span>Explore All Estate Harvests & Seasonings</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Interactive Botanical & Aroma Matrix */}
           {/* 3. Interactive Botanical & Aroma Matrix */}
      <section id="science-matrix" className="section-pad bg-forest-dark text-cream relative overflow-hidden border-y border-gold/25">
        <div 
          aria-hidden="true" 
          className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" 
        />
        
        <div className="container-max relative z-10 px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-2 border border-gold/30">
                <Leaf size={13} />
                Botanical Precision
              </span>
              <h2 className="heading-lg text-cream">
                The Science of Volatile Aromas
              </h2>
              <p className="text-cream/75 text-sm sm:text-base mt-2 max-w-lg mx-auto">
                Explore origin terroir, chemical chromatography potencies, and preservation profiles.
              </p>
            </div>
          </ScrollReveal>

          {/* Tab Selector Buttons */}
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto hide-scrollbar gap-2 sm:gap-3 mb-10 pb-2">
            {sensoryFeatures.map((spice, idx) => {
              const isActive = activeSpiceTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveSpiceTab(idx)}
                  className={`cursor-pointer px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2.5 whitespace-nowrap border ${
                    isActive
                      ? "bg-gold text-forest-dark border-gold shadow-lg shadow-gold/20 scale-[1.03]"
                      : "bg-white/5 text-cream/80 border-white/10 hover:border-gold/40 hover:bg-white/10"
                  }`}
                >
                  <span 
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm" 
                    style={{ backgroundColor: spice.color }} 
                  />
                  <span>{spice.title}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Card Presentation */}
          <div className="max-w-5xl mx-auto bg-white/5 border border-gold/30 rounded-[2rem] p-5 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpiceTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center"
              >
                <div className="lg:col-span-5 relative">
                  <div className="aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden border border-gold/30 relative shadow-2xl bg-forest">
                    <img
                      src={sensoryFeatures[activeSpiceTab].image}
                      alt={sensoryFeatures[activeSpiceTab].title}
                      className="w-full h-full object-cover object-center filter saturate-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest/20 to-transparent" />
                    
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-forest-dark/85 backdrop-blur-md border border-gold/30 text-[10px] font-mono tracking-wider text-gold uppercase">
                        {sensoryFeatures[activeSpiceTab].tag}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 bg-forest-dark/80 backdrop-blur-md border border-white/10 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-gold text-[10px] font-mono uppercase tracking-widest">
                        <MapPin size={11} />
                        <span>Authentic Origin Terroir</span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-cream mt-0.5">
                        {sensoryFeatures[activeSpiceTab].elevation}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                  <div>
                    <span className="text-xs italic font-serif text-gold block">
                      {sensoryFeatures[activeSpiceTab].latin}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream mt-1">
                      {sensoryFeatures[activeSpiceTab].title}
                    </h3>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-gold mb-1">
                      Aroma & Flavor Architecture
                    </div>
                    <p className="text-cream/90 text-xs sm:text-sm leading-relaxed">
                      {sensoryFeatures[activeSpiceTab].profile}
                    </p>
                    <div className="text-[11px] text-cream/60 mt-2 pt-2 border-t border-white/10">
                      <span className="text-gold font-medium">Culinary Pairing:</span> {sensoryFeatures[activeSpiceTab].pairing}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 sm:p-4">
                      <div className="flex items-center gap-1.5 text-gold mb-1">
                        <Flame size={15} />
                        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">Active Marker</span>
                      </div>
                      <p className="font-serif text-base sm:text-lg font-bold text-cream truncate">
                        {sensoryFeatures[activeSpiceTab].curcumin}
                      </p>
                      <span className="text-[10px] text-emerald-400 block mt-0.5">Lab Verified</span>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 sm:p-4">
                      <div className="flex items-center gap-1.5 text-gold mb-1">
                        <ThermometerSnowflake size={15} />
                        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">Purity</span>
                      </div>
                      <p className="font-serif text-base sm:text-lg font-bold text-cream truncate">
                        {sensoryFeatures[activeSpiceTab].oil}
                      </p>
                      <span className="text-[10px] text-cream/60 block mt-0.5">Zero Adulteration</span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    {/* FIXED BUTTON: Solid Gold with glow, no transparent outline */}
                    <Link
                      to="/products"
                      className="inline-flex items-center justify-center gap-2 bg-gold text-forest hover:bg-yellow-400 px-6 py-3 rounded-full font-bold text-xs transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] hover:-translate-y-0.5"
                    >
                      <span>Shop This Batch</span>
                      <ArrowRight size={14} />
                    </Link>
                    <span className="text-xs text-emerald-400 font-medium flex items-center justify-center sm:justify-start gap-1.5">
                      <CheckCircle2 size={15} />
                      Zero Synthetic Dyes or Fillers
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. Editorial Story Teaser Frame */}
      <section className="section-pad bg-white relative overflow-hidden">
        <div className="container-max">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            <div className="lg:col-span-5 relative">
              <ScrollReveal>
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div 
                    aria-hidden="true" 
                    className="absolute -inset-2.5 rounded-[2.5rem] border-2 border-gold/30 rotate-1 transition-transform duration-700 hover:rotate-0" 
                  />

                  <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-forest/10 bg-forest-dark">
                    <img
                      src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85"
                      alt="Wayanad Highland Spice Agroforest"
                      className="w-full h-full object-cover object-center filter saturate-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/30 to-transparent" />

                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-forest/10 flex items-center gap-1.5">
                      <Sun size={13} className="text-gold" />
                      <span className="text-[11px] font-semibold text-charcoal">Shade & Solar Cured</span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 bg-forest-dark/90 backdrop-blur-md border border-gold/30 rounded-2xl p-4 text-cream">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gold block">
                        Estate Coordinates
                      </span>
                      <p className="font-serif text-sm sm:text-base font-bold text-cream mt-0.5">
                        Wayanad Forest Highlands, Kerala (11.6854° N, 76.1320° E)
                      </p>
                      <p className="text-[11px] text-cream/70 mt-1">
                        Cultivated under canopy biodiversity: Black pepper, cardamom, wild arabica, and jackfruit trees.
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delay={0.15}>
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-forest text-xs font-semibold tracking-[0.25em] uppercase border border-gold/30">
                    <Leaf size={13} className="text-forest" />
                    {t.home.storyBadge || "Our Terroir Manifesto"}
                  </span>

                  <h2 className="heading-lg text-forest mt-3.5 tracking-tight leading-tight">
                    {t.home.storyTitle}
                  </h2>

                  <div className="w-14 h-1 bg-gold mt-4 mb-6 rounded-full" />

                  <div className="space-y-4 text-charcoal/80 leading-relaxed text-sm sm:text-base">
                    <p className="font-light">{t.home.storyPara1}</p>
                    <p className="text-charcoal/70">{t.home.storyPara2}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 my-6 border-y border-forest/10">
                    <div>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-forest block">4th Gen</span>
                      <span className="text-[11px] text-charcoal/60 uppercase tracking-wide">Tribal Heritage Soil</span>
                    </div>
                    <div className="border-x border-forest/10 px-2 sm:px-3">
                      <span className="font-serif text-xl sm:text-2xl font-bold text-forest block">100%</span>
                      <span className="text-[11px] text-charcoal/60 uppercase tracking-wide">Single Estate Direct</span>
                    </div>
                    <div>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-forest block">0%</span>
                      <span className="text-[11px] text-charcoal/60 uppercase tracking-wide">Middlemen & Fillers</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4">
                    <Link 
                      to="/story" 
                      className="btn-primary inline-flex items-center gap-2 group px-7 py-3.5 shadow-md shadow-forest/20 hover:shadow-xl transition-all"
                    >
                      <span>{t.home.storyBtn}</span>
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <a 
                      href="#lab-summary" 
                      className="inline-flex items-center gap-2 text-forest text-xs sm:text-sm font-semibold hover:text-gold transition-colors py-2 px-3"
                    >
                      <span>Explore HPLC Purity Standards</span>
                      <ArrowRight size={13} />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Production Process Section */}
      <ProcessSection />

      {/* 6. Scientific Lab Summary & Certificate Verification */}
      <LabSummary />

      {/* 7. Artisanal Vault / Tasting Edition Highlight */}
      <section className="section-pad bg-cream relative">
        <div className="container-max">
          <div className="bg-gradient-to-br from-forest-dark via-forest to-forest-deep text-cream rounded-[2.5rem] p-6 sm:p-10 lg:p-14 border border-gold/40 shadow-2xl relative overflow-hidden">
            <div 
              aria-hidden="true" 
              className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-gold/15 blur-3xl pointer-events-none" 
            />

            <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-semibold tracking-[0.2em] uppercase border border-gold/30">
                  <PackageCheck size={14} />
                  Curated Connoisseur Edition
                </span>
                
                <h3 className="font-serif text-2xl sm:text-4xl font-bold text-cream">
                  The Master Chef Triad Tasting Vault
                </h3>
                
                <p className="text-cream/80 text-xs sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Experience our three sovereign signatures—Kandhamal High-Curcumin Haldi, Stemless Guntur Pods, and 12-Spice Malabar Garam—encased in custom UV-protective violet glass flacons with carved brass dose spoons.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-2">
                  <div className="flex items-center gap-2 text-gold text-xs sm:text-sm font-medium">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    <span>Complimentary Teakwood Storage Caddy</span>
                  </div>
                  <div className="flex items-center gap-2 text-gold text-xs sm:text-sm font-medium">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    <span>Signed Harvest Certificate of Analysis</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 text-center lg:text-right flex flex-col items-center lg:items-end justify-center">
                <div className="mb-2">
                  <span className="text-xs text-gold font-mono uppercase tracking-widest block">Collector Offering</span>
                  <div className="font-serif text-3xl font-bold text-cream">$58 <span className="text-sm font-normal text-cream/60">($74 value)</span></div>
                </div>

                <Link
                  to="/products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold text-forest-dark hover:bg-gold-light shadow-xl shadow-gold/20 px-8 py-4 rounded-full text-sm font-bold transition-all duration-300"
                >
                  <span>Acquire Master Vault</span>
                  <ArrowRight size={16} />
                </Link>

                <p className="text-[11px] text-cream/60 mt-3">
                  Limited winter harvest release • 140 vaults remaining
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Verified Chef & Connoisseur Feedback */}
      {FEEDBACK.length > 0 && (
        <section className="section-pad bg-cream-soft border-t border-forest/10 relative">
          <div className="container-max">
            <ScrollReveal>
              <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-2">
                  <Star size={13} className="text-gold fill-gold" />
                  {t.home.feedbackBadge || "Customer Experiences"}
                </span>
                <h2 className="heading-lg text-forest">
                  {t.home.feedbackTitle || "Real Words From Real Kitchens"}
                </h2>
                <p className="text-charcoal/70 text-sm sm:text-base mt-2">
                  From Michelin dining rooms to family stovetops, here is why culinary artisans trust our harvest.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {FEEDBACK.map((f, i) => (
                <ScrollReveal key={f.id || `${f.name}-${i}`} delay={i * 0.1}>
                  <div className="h-full bg-white rounded-3xl p-6 sm:p-7 lg:p-8 border border-forest/10 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative group">
                    <Quote 
                      size={40} 
                      className="absolute top-6 right-6 text-forest/5 group-hover:text-gold/20 transition-colors pointer-events-none" 
                    />

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-1 text-gold">
                          {[...Array(5)].map((_, starIdx) => (
                            <Star key={starIdx} size={14} className="fill-gold" />
                          ))}
                        </div>
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Check size={10} className="stroke-[3]" />
                          {f.badge || "Verified"}
                        </span>
                      </div>

                      <p className="text-charcoal/80 text-xs sm:text-sm leading-relaxed italic relative z-10">
                        &ldquo;{f.text}&rdquo;
                      </p>

                      {f.favorite && (
                        <div className="mt-4 pt-3 border-t border-forest/5 text-[11px] text-forest/70 font-medium">
                          <span className="text-gold-dark font-semibold">Staple:</span> {f.favorite}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3 pt-5 mt-5 border-t border-forest/5">
                      {f.avatar ? (
                        <img
                          src={f.avatar}
                          alt={f.name}
                          className="w-11 h-11 rounded-full object-cover border border-gold/30 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-forest text-cream font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
                          {f.name ? f.name.charAt(0).toUpperCase() : "★"}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="text-forest font-serif font-bold text-sm truncate">
                          {f.name}
                        </p>
                        <p className="text-[11px] text-charcoal/60 truncate">
                          {f.title}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Interactive FAQ Section */}
      <FAQ />

      {/* 10. Final Call To Action Banner */}
      <section className="py-16 sm:py-20 bg-forest-dark text-cream relative overflow-hidden border-t border-gold/30 text-center">
        <div className="container-max relative z-10 max-w-3xl mx-auto px-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4 border border-gold/30">
            <Sparkles size={13} />
            Direct Estate Dispatch
          </span>
          <h2 className="heading-lg text-cream">
            Elevate Your Culinary Craft Today
          </h2>
          <p className="text-cream/75 text-sm sm:text-base mt-3 leading-relaxed">
            Every batch is packed in biophotonic violet glass directly after granite stone milling to lock in fresh harvest terpenes. Free nationwide climate-controlled shipping on orders over $50.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold text-forest-dark font-bold text-sm tracking-wide shadow-xl shadow-gold/20 hover:bg-gold-light transition-all"
            >
              <span>Shop 2026 Winter Harvest</span>
              <ArrowRight size={16} />
            </Link>
            <a
              href="#science-matrix"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 text-cream border border-white/15 text-sm font-medium transition-all"
            >
              <span>Explore Chemical Terpene Profiles</span>
            </a>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-cream/60">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-gold" />
              100% Satisfaction or Full Refund
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-gold" />
              Direct Estate Traceability
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-gold" />
              Zero Adulteration Guarantee
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
