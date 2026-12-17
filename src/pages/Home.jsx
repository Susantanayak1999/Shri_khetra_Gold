import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ShieldCheck,
  Leaf,
  ArrowRight,
  CheckCircle2,
  Flame,
  MapPin,
  MessageCircle,
} from "lucide-react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import ProcessSection from "../components/ProcessSection";
import LabSummary from "../components/LabSummary";
import FAQ from "../components/FAQ";
import ScrollReveal from "../components/ScrollReveal";
import { useAdminData } from "../context/AdminDataContext";
import { useLanguage } from "../context/LanguageContext";

const LAB_IMAGE =
  "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80";
const STORY_IMAGE =
  "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85";

export default function Home() {
  const { t } = useLanguage();
  const { products: PRODUCTS, site: SITE, labReport: LAB_REPORT } = useAdminData();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Haldi (In Stock)", "Coming Soon"];

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => {
          if (selectedCategory === "Haldi (In Stock)") return p.status === "live";
          if (selectedCategory === "Coming Soon") return p.status === "soon";
          return true;
        });

  return (
    <div className="relative overflow-hidden bg-cream min-h-screen text-charcoal">
      <Hero />

      {/* ---------------- PRODUCTS ---------------- */}
      <section id="featured-harvest" className="section-pad relative overflow-hidden bg-cream">
        <div className="container-max relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-3">
                <Sparkles size={13} className="text-gold" />
                {t?.home?.productsTitle || "Our Products"}
              </span>
              <h2 className="heading-lg text-forest mt-1">
                {t?.home?.productsSub || "Small Batches, Big Aroma"}
              </h2>
              <p className="text-charcoal/70 text-sm sm:text-base mt-2 max-w-xl mx-auto">
                Ground in small batches. Every batch is lab tested.
              </p>
            </div>
          </ScrollReveal>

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
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
            {filteredProducts.map((p, i) => (
              <ScrollReveal key={p.id || i} delay={i * 0.08}>
                <div className="h-full">
                  <ProductCard product={p} />
                </div>
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-charcoal/60">
            All prices are MRP, inclusive of all taxes. Best before date is printed on every pouch.
          </p>

          <div className="mt-8 sm:mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-forest/15 text-forest hover:text-gold-dark hover:border-gold text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <span>View All Products</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- LAB SECTION ---------------- */}
      <section
        id="science-matrix"
        className="section-pad bg-forest-dark text-cream relative overflow-hidden border-y border-gold/25"
      >
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

        <div className="container-max relative z-10 px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-2 border border-gold/30">
                <Leaf size={13} />
                Lab Tested
              </span>
              <h2 className="heading-lg text-cream">
                Every batch has a lab report online
              </h2>
              <p className="text-cream/75 text-sm sm:text-base mt-2 max-w-lg mx-auto">
                Batch {LAB_REPORT?.batch || "SGM-HAL-001"} was tested at Kalyani Laboratories, Bhubaneswar. All tests for lead chromate, heavy metals, and aflatoxin passed.
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-5xl mx-auto bg-white/5 border border-gold/30 rounded-[2rem] p-5 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 relative">
                <div className="aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden border border-gold/30 relative shadow-2xl bg-forest">
                  <img
                    src={LAB_IMAGE}
                    alt="Turmeric powder"
                    className="w-full h-full object-cover object-center filter saturate-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 bg-forest-dark/80 backdrop-blur-md border border-white/10 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-gold text-[10px] font-mono uppercase tracking-widest">
                      <MapPin size={11} />
                      <span>Origin</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-cream mt-0.5">
                      Kandhamal, Odisha
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <div>
                  <span className="text-xs italic font-serif text-gold block">Curcuma longa</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream mt-1">
                    Kandhamal Haldi (Turmeric)
                  </h3>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gold mb-1">
                    Details
                  </div>
                  <p className="text-cream/90 text-xs sm:text-sm leading-relaxed">
                    Aroma: Deep, earthy fragrance of turmeric.
                  </p>
                  <div className="text-[11px] text-cream/60 mt-2 pt-2 border-t border-white/10">
                    <span className="text-gold font-medium">Where to use:</span> Dal tadka, sabzi, curry, haldi doodh, pickles.
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 sm:p-4">
                    <div className="flex items-center gap-1.5 text-gold mb-1">
                      <Flame size={15} />
                      <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                        Curcuminoid
                      </span>
                    </div>
                    <p className="font-serif text-base sm:text-lg font-bold text-cream">
                      {LAB_REPORT?.curcuminoid || "2.20% (FSSAI min. 2.0%)"}
                    </p>
                    <span className="text-[10px] text-emerald-400 block mt-0.5">
                      Lab Tested
                    </span>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 sm:p-4">
                    <div className="flex items-center gap-1.5 text-gold mb-1">
                      <ShieldCheck size={15} />
                      <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                        Quality
                      </span>
                    </div>
                    <p className="font-serif text-base sm:text-lg font-bold text-cream">
                      {LAB_REPORT?.result || "FSSAI parameters: Pass"}
                    </p>
                    <span className="text-[10px] text-cream/60 block mt-0.5">
                      Lead chromate: {LAB_REPORT?.leadChromate || "Not Detected"}
                    </span>
                  </div>
                </div>

                {(LAB_REPORT?.sampleId || LAB_REPORT?.date) && (
                  <p className="text-[11px] text-cream/60">
                    {LAB_REPORT.sampleId && <>Report No.: {LAB_REPORT.sampleId}</>}
                    {LAB_REPORT.sampleId && LAB_REPORT.date && " · "}
                    {LAB_REPORT.date && <>Report Date: {LAB_REPORT.date}</>}
                  </p>
                )}

                <p className="text-[11px] text-cream/50 leading-relaxed">
                  Results are for the tested sample of Batch {LAB_REPORT?.batch || "SGM-HAL-001"}. Every new batch gets its own report.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center gap-2 bg-gold text-forest hover:bg-yellow-400 px-6 py-3 rounded-full font-bold text-xs transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] hover:-translate-y-0.5"
                  >
                    <span>Shop This Batch</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/quality"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-cream border border-white/20 hover:bg-white/10 transition-all"
                  >
                    <span>Original Lab Report</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- STORY ---------------- */}
      <section className="section-pad bg-white relative overflow-hidden">
        <div className="container-max">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 relative">
              <ScrollReveal>
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="absolute -inset-2.5 rounded-[2.5rem] border-2 border-gold/30 rotate-1 transition-transform duration-700 hover:rotate-0" />
                  <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-forest/10 bg-forest-dark">
                    <img
                      src={STORY_IMAGE}
                      alt="Spices"
                      className="w-full h-full object-cover object-center filter saturate-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/30 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 bg-forest-dark/90 backdrop-blur-md border border-gold/30 rounded-2xl p-4 text-cream">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gold block">
                        Sourcing Region
                      </span>
                      <p className="font-serif text-sm sm:text-base font-bold text-cream mt-0.5">
                        Kandhamal, Odisha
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
                    {t?.home?.storyTitle || "Our Story"}
                  </span>
                  <h2 className="heading-lg text-forest mt-3.5 tracking-tight leading-tight">
                    From Shrikhetra, with Shraddha
                  </h2>
                  <div className="w-14 h-1 bg-gold mt-4 mb-6 rounded-full" />
                  <div className="space-y-4 text-charcoal/80 leading-relaxed text-sm sm:text-base">
                    <p className="font-light">
                      {t?.home?.storyPara1 || "The name Shrikhetra is associated with Jagannath Dham. We are a small home-scale business from Gualsingh, Kendrapara. Turmeric comes from Kandhamal, and every batch is tested at Kalyani Laboratories, Bhubaneswar."}
                    </p>
                    <p className="text-charcoal/70">
                      {t?.home?.storyPara2 || "We write only what can be verified, ensuring transparency for your family's kitchen."}
                    </p>
                  </div>
                  <div className="mt-8 pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4">
                    <Link
                      to="/story"
                      className="btn-primary inline-flex items-center gap-2 group px-7 py-3.5 shadow-md shadow-forest/20 hover:shadow-xl transition-all"
                    >
                      <span>{t?.home?.storyBtn || "Read Our Full Story"}</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <ProcessSection />
      <LabSummary />

      {/* ---------------- FINAL CTA ---------------- */}
      <section className="py-16 sm:py-20 bg-forest-dark text-cream relative overflow-hidden border-t border-gold/30 text-center">
        <div className="container-max relative z-10 max-w-3xl mx-auto px-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4 border border-gold/30">
            <Sparkles size={13} />
            Kandhamal Haldi, With Batch Report
          </span>
          <h2 className="heading-lg text-cream">Order Kandhamal Haldi Today</h2>
          <p className="text-cream/75 text-sm sm:text-base mt-3 leading-relaxed">
            Kandhamal turmeric, ground and packed in Kendrapara. The lab report for every batch is available on our website.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={`https://wa.me/${SITE?.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold text-forest-dark font-bold text-sm tracking-wide shadow-xl shadow-gold/20 hover:bg-gold-light transition-all"
            >
              <MessageCircle size={18} />
              <span>Order on WhatsApp</span>
            </a>
            <Link
              to="/quality"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 text-cream border border-white/15 text-sm font-medium transition-all"
            >
              <span>View Lab Report</span>
            </Link>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-cream/60">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-gold" />
              Batch number on every pouch
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-gold" />
              Lab report online
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-gold" />
              Talk directly to the owner
            </span>
          </div>
        </div>
      </section>

      <FAQ />
    </div>
  );
}