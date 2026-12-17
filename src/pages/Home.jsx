import React, { useState, useEffect } from "react";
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
  FlaskConical,
  Droplets,
  Utensils,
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
  "/images/kandhamal-to-shrikhetra-story.png";

const DEFAULT_REGION = {
  stateName: "India",
  peopleName: "Indian",
  kitchenTitle: "How Indian Kitchens Use Haldi Every Day",
  kitchenSubtitle:
    "One single ingredient — used across everyday meals, traditional drinks, and homemade pickles.",
};

const REGION_LOOKUP = {
  odisha: {
    stateName: "Odisha",
    peopleName: "Odia",
    kitchenTitle: "How Odia Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dalma, besara, haldi doodh, and homemade achaar across Odisha.",
  },
  orissa: {
    stateName: "Odisha",
    peopleName: "Odia",
    kitchenTitle: "How Odia Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dalma, besara, haldi doodh, and homemade achaar across Odisha.",
  },
  karnataka: {
    stateName: "Karnataka",
    peopleName: "Kannadiga",
    kitchenTitle: "How Kannadiga Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in huli, saaru, majjige huli, and household pickles.",
  },
  maharashtra: {
    stateName: "Maharashtra",
    peopleName: "Maharashtrian",
    kitchenTitle: "How Maharashtrian Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in varan bhaat, amti, usal, and everyday masalas.",
  },
  "tamil nadu": {
    stateName: "Tamil Nadu",
    peopleName: "Tamil",
    kitchenTitle: "How Tamil Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in sambar, rasam, kootu, and household pickles.",
  },
  "west bengal": {
    stateName: "West Bengal",
    peopleName: "Bengali",
    kitchenTitle: "How Bengali Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in macher jhol, dal, torkari, and homemade achaar.",
  },
  kerala: {
    stateName: "Kerala",
    peopleName: "Malayali",
    kitchenTitle: "How Malayali Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in sambar, avial, meen curry, and household pickles.",
  },
  "andhra pradesh": {
    stateName: "Andhra Pradesh",
    peopleName: "Telugu",
    kitchenTitle: "How Telugu Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in pulusu, pappu, avakaya, and daily curries.",
  },
  telangana: {
    stateName: "Telangana",
    peopleName: "Telugu",
    kitchenTitle: "How Telugu Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in pulusu, pappu, avakaya, and daily curries.",
  },
  gujarat: {
    stateName: "Gujarat",
    peopleName: "Gujarati",
    kitchenTitle: "How Gujarati Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dal, shaak, thepla, and household pickles.",
  },
  rajasthan: {
    stateName: "Rajasthan",
    peopleName: "Rajasthani",
    kitchenTitle: "How Rajasthani Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dal baati, gatte ki sabzi, and everyday curries.",
  },
  punjab: {
    stateName: "Punjab",
    peopleName: "Punjabi",
    kitchenTitle: "How Punjabi Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dal makhani, sabzi, and family curries.",
  },
  "madhya pradesh": {
    stateName: "Madhya Pradesh",
    peopleName: "Indian",
    kitchenTitle: "How Indian Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used across everyday meals, traditional drinks, and homemade pickles.",
  },
  delhi: {
    stateName: "Delhi",
    peopleName: "Delhi",
    kitchenTitle: "How Delhi Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dals, curries, parathas, and homemade pickles.",
  },
  "uttar pradesh": {
    stateName: "Uttar Pradesh",
    peopleName: "North Indian",
    kitchenTitle: "How North Indian Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dal, sabzi, kadhi, and everyday masalas.",
  },
  bihar: {
    stateName: "Bihar",
    peopleName: "Bihari",
    kitchenTitle: "How Bihari Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dal, sabzi, litti chokha, and household pickles.",
  },
  jharkhand: {
    stateName: "Jharkhand",
    peopleName: "Jharkhandi",
    kitchenTitle: "How Jharkhandi Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dal, sabzi, and traditional everyday curries.",
  },
  chhattisgarh: {
    stateName: "Chhattisgarh",
    peopleName: "Chhattisgarhi",
    kitchenTitle: "How Chhattisgarhi Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dal, bhajji, and household masalas.",
  },
  assam: {
    stateName: "Assam",
    peopleName: "Assamese",
    kitchenTitle: "How Assamese Kitchens Use Haldi Every Day",
    kitchenSubtitle:
      "One single ingredient — used in dal, masor tenga, and household pickles.",
  },
};

const TURMERIC_USES = [
  {
    icon: Utensils,
    title: "Everyday Cooking",
    text: "Dal tadka, sabzi, curry, and rice — natural golden colour and warm earthy flavour.",
  },
  {
    icon: Droplets,
    title: "Haldi Doodh",
    text: "A comforting golden turmeric milk for cold evenings and family routines.",
  },
  {
    icon: Flame,
    title: "Pickles & Marinades",
    text: "Deep, authentic Kandhamal aroma for homemade achaar and spice blends.",
  },
  {
    icon: Leaf,
    title: "Kitchen Staple",
    text: "A single-ingredient turmeric used daily across Indian households.",
  },
];

const matchRegion = (rawText) => {
  if (!rawText) return null;
  const lowered = String(rawText).toLowerCase();
  for (const key of Object.keys(REGION_LOOKUP)) {
    if (lowered.includes(key)) return REGION_LOOKUP[key];
  }
  return null;
};

const fetchWithTimeout = async (url, ms = 3500) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    clearTimeout(timer);
    return null;
  }
};

const detectRegionByLanguage = () => {
  try {
    const langs = [...(navigator.languages || []), navigator.language || ""].map((l) =>
      l.toLowerCase()
    );

    for (const lang of langs) {
      if (lang.includes("-or") || lang.startsWith("or")) return REGION_LOOKUP.odisha;
      if (lang.includes("-kn") || lang.startsWith("kn")) return REGION_LOOKUP.karnataka;
      if (lang.includes("-mr") || lang.startsWith("mr")) return REGION_LOOKUP.maharashtra;
      if (lang.includes("-ta") || lang.startsWith("ta")) return REGION_LOOKUP["tamil nadu"];
      if (lang.includes("-te") || lang.startsWith("te")) return REGION_LOOKUP["andhra pradesh"];
      if (lang.includes("-gu") || lang.startsWith("gu")) return REGION_LOOKUP.gujarat;
      if (lang.includes("-ml") || lang.startsWith("ml")) return REGION_LOOKUP.kerala;
      if (lang.includes("-pa") || lang.startsWith("pa")) return REGION_LOOKUP.punjab;
      if (lang.includes("-bn") || lang.startsWith("bn")) return REGION_LOOKUP["west bengal"];
    }
  } catch {
    // ignore
  }
  return null;
};

export default function Home() {
  const { t } = useLanguage();
  const { products: PRODUCTS, site: SITE, labReport: LAB_REPORT } = useAdminData();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [region, setRegion] = useState(() => detectRegionByLanguage() || DEFAULT_REGION);

  useEffect(() => {
    let cancelled = false;

    const runDetection = async () => {
      const ipapiData = await fetchWithTimeout("https://ipapi.co/json/");
      if (!cancelled && ipapiData) {
        const country = (ipapiData.country_code || "").toUpperCase();
        if (country === "IN") {
          const found =
            matchRegion(ipapiData.region) ||
            matchRegion(ipapiData.city) ||
            matchRegion(ipapiData.region_code);
          if (found) {
            setRegion(found);
            return;
          }
        }
      }

      const ipwho = await fetchWithTimeout("https://ipwho.is/");
      if (!cancelled && ipwho?.success !== false && ipwho?.country_code === "IN") {
        const found = matchRegion(ipwho.region) || matchRegion(ipwho.city);
        if (found) {
          setRegion(found);
          return;
        }
      }

      const ipinfo = await fetchWithTimeout("https://ipinfo.io/json");
      if (!cancelled && ipinfo) {
        const found = matchRegion(ipinfo.region) || matchRegion(ipinfo.city);
        if (found) {
          setRegion(found);
          return;
        }
      }
    };

    runDetection();
    return () => {
      cancelled = true;
    };
  }, []);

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

      {/* PRODUCTS */}
      <section
        id="kandhamal-haldi"
        aria-label="Kandhamal Haldi Products"
        className="section-pad relative overflow-hidden bg-cream"
      >
        <div className="container-max relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-3">
                <Sparkles size={13} className="text-gold" />
                {t?.home?.productsTitle || "Pure Kandhamal Haldi"}
              </span>
              <h2 className="heading-lg text-forest mt-1">
                {t?.home?.productsSub || "Pure Kandhamal Haldi, Packed in Small Batches"}
              </h2>
              <p className="text-charcoal/70 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
                Golden turmeric from Kandhamal, Odisha. Ground in small batches, packed in
                Kendrapara, and tested at Kalyani Laboratories. Choose your pack size.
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

          <p className="mt-6 text-center text-xs text-charcoal/60 max-w-2xl mx-auto">
            MRP inclusive of all taxes. Net quantity and best-before printed on every pouch.
            Orders confirmed via WhatsApp.
          </p>

          <div className="mt-8 sm:mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-forest/15 text-forest hover:text-gold-dark hover:border-gold text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <span>View All Pack Sizes</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* LAB REPORT */}
      <section
        id="lab-report"
        aria-label="Kandhamal Haldi Lab Report"
        className="section-pad bg-forest-dark text-cream relative overflow-hidden border-y border-gold/25"
      >
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

        <div className="container-max relative z-10 px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-2 border border-gold/30">
                <FlaskConical size={13} />
                Lab-Tested Batch • {LAB_REPORT?.batch || "SGM-HAL-001"}
              </span>
              <h2 className="heading-lg text-cream">
                Tested in a Lab. Reported in Public.
              </h2>
              <p className="text-cream/75 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
                Batch {LAB_REPORT?.batch || "SGM-HAL-001"} was tested at Kalyani Laboratories,
                Bhubaneswar. FSSAI quality parameters passed — lead chromate, heavy metals, and
                aflatoxin tests cleared.
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-5xl mx-auto bg-white/5 border border-gold/30 rounded-[2rem] p-5 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 relative">
                <div className="aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden border border-gold/30 relative shadow-2xl bg-forest">
                  <img
                    src={LAB_IMAGE}
                    alt="Kandhamal Haldi turmeric powder - Batch SGM-HAL-001"
                    className="w-full h-full object-cover object-center filter saturate-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 bg-forest-dark/80 backdrop-blur-md border border-white/10 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-gold text-[10px] font-mono uppercase tracking-widest">
                      <MapPin size={11} />
                      <span>Sourcing Region</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-cream mt-0.5">
                      Kandhamal, Odisha
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <div>
                  <span className="text-xs italic font-serif text-gold block">
                    Curcuma longa
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream mt-1">
                    Kandhamal Haldi (Turmeric Powder)
                  </h3>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gold mb-1">
                    Aroma & Kitchen Use
                  </div>
                  <p className="text-cream/90 text-xs sm:text-sm leading-relaxed">
                    Deep, earthy turmeric fragrance. Use in dal tadka, sabzi, curry, haldi doodh,
                    and homemade achaar.
                  </p>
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
                  Results are for the tested sample of Batch{" "}
                  {LAB_REPORT?.batch || "SGM-HAL-001"}. Every new batch gets its own report.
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
                    <span>View Original Lab Report</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TURMERIC USES (DYNAMIC REGION) */}
      <section className="section-pad bg-cream relative overflow-hidden">
        <div className="container-max relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-3">
                <Leaf size={13} className="text-gold" />
                Everyday Kitchen Uses
              </span>
              <h2 className="heading-lg text-forest">{region.kitchenTitle}</h2>
              <p className="text-charcoal/70 text-sm sm:text-base mt-3 max-w-xl mx-auto">
                {region.kitchenSubtitle}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TURMERIC_USES.map((use, idx) => {
              const Icon = use.icon;
              return (
                <ScrollReveal key={use.title} delay={idx * 0.1}>
                  <div className="h-full bg-white rounded-3xl p-6 border border-forest/10 shadow-sm hover:shadow-lg transition-all">
                    <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-forest mb-4">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-forest">
                      {use.title}
                    </h3>
                    <p className="text-sm text-charcoal/70 mt-2 leading-relaxed">
                      {use.text}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section
        id="about-shrikhetra"
        aria-label="About Shrikhetra Gold Masala"
        className="section-pad bg-white relative overflow-hidden"
      >
        <div className="container-max">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 relative">
              <ScrollReveal>
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="absolute -inset-2.5 rounded-[2.5rem] border-2 border-gold/30 rotate-1 transition-transform duration-700 hover:rotate-0" />
                  <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-forest/10 bg-forest-dark">
                    <img
                      src={STORY_IMAGE}
                      alt="Kandhamal turmeric sourcing"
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
                    Our Story: From Odisha to Your Kitchen
                  </h2>
                  <div className="w-14 h-1 bg-gold mt-4 mb-6 rounded-full" />
                  <div className="space-y-4 text-charcoal/80 leading-relaxed text-sm sm:text-base">
                    <p className="font-light">
                      {t?.home?.storyPara1 ||
                        "The name Shrikhetra is associated with Jagannath Dham. We are a small home-scale business from Gualsingh, Kendrapara. Turmeric comes from Kandhamal, and every batch is tested at Kalyani Laboratories, Bhubaneswar."}
                    </p>
                    <p className="text-charcoal/70">
                      {t?.home?.storyPara2 ||
                        "We write only what can be verified, ensuring transparency for your family's kitchen."}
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

      {/* FINAL CTA */}
      <section
        aria-label="Order Kandhamal Haldi on WhatsApp"
        className="py-16 sm:py-20 bg-forest-dark text-cream relative overflow-hidden border-t border-gold/30 text-center"
      >
        <div className="container-max relative z-10 max-w-3xl mx-auto px-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4 border border-gold/30">
            <Sparkles size={13} />
            Kandhamal Haldi, With Batch Report
          </span>
          <h2 className="heading-lg text-cream">
            Order Kandhamal Haldi Directly on WhatsApp
          </h2>
          <p className="text-cream/75 text-sm sm:text-base mt-3 leading-relaxed">
            Kandhamal turmeric, ground and packed in Kendrapara. The lab report for every batch is
            available on our website.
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