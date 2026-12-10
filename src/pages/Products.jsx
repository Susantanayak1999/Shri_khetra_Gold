import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  ExternalLink, 
  Search, 
  FlaskConical,
  Award,
  Shield,
  Hexagon,
  X,
  ChevronRight,
  ArrowUpDown,
  RotateCcw,
  Check,
  Download
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import ScrollReveal from "../components/ScrollReveal";
import { PRODUCTS, LAB_REPORT } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

export default function Products() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const categories = [
    { id: "all", label: "All Products" },
    { id: "live", label: "In Stock" },
    { id: "soon", label: "Coming Soon" },
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      let matchesCategory = true;
      if (selectedCategory !== "all") {
        matchesCategory = p.status === selectedCategory;
      }

      const searchLower = searchQuery.toLowerCase().trim();
      if (!searchLower) return matchesCategory;

      const productName = p.name ? p.name.toLowerCase() : "";
      const productDesc = p.description ? p.description.toLowerCase() : "";
      
      const matchesSearch = productName.includes(searchLower) || productDesc.includes(searchLower);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleDownloadReport = (e) => {
    e.preventDefault();
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
    // In a real scenario, this would trigger the PDF download
    // window.open(LAB_REPORT.pdf, "_blank");
  };

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
  };

  // 3D Stamp Animation Variants
  const stampVariants = {
    hidden: { scale: 3, opacity: 0, rotate: -30 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      rotate: -12,
      transition: { type: "spring", stiffness: 300, damping: 20, delay: 0.6 } 
    }
  };

  return (
    <div className="bg-cream min-h-screen pt-20 sm:pt-28 pb-24 relative overflow-hidden text-charcoal">
      
      {/* Ambient Lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-max px-4 sm:px-6 relative z-10">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-medium text-forest/60">
          <Link to="/" className="hover:text-forest transition-colors">Home</Link>
          <ChevronRight size={12} className="text-forest/30" />
          <span className="text-forest font-semibold">Shop</span>
        </nav>

        {/* Page Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-3">
              <Sparkles size={13} className="text-gold" />
              {t?.products?.title || "Our Products"}
            </span>
            <h1 className="heading-xl text-forest mt-1">
              {t?.products?.allProducts || "The Spice Vault"}
            </h1>
            <div className="flex items-center justify-center gap-2 mt-4 mb-5">
              <span className="h-px w-10 bg-gold/50" />
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="h-px w-10 bg-gold/50" />
            </div>
            <p className="text-charcoal/75 text-base leading-relaxed max-w-2xl mx-auto">
              {t?.products?.allProductsDesc || "Single-origin, small-batch spices sourced directly from Kandhamal. Ground at local mills and laboratory tested for your safety."}
            </p>
          </div>
        </ScrollReveal>

        {/* Filter & Search Bar */}
        <div className="mb-10 max-w-4xl mx-auto">
          <div className="bg-white/90 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-forest/10 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
            
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 hide-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap border ${
                    selectedCategory === cat.id
                      ? "bg-forest text-cream border-forest shadow-md"
                      : "bg-cream/70 text-charcoal/70 border-forest/5 hover:bg-forest/10 hover:text-forest"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input
                type="text"
                placeholder="Search spices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2.5 bg-cream/70 rounded-full text-sm text-charcoal placeholder-charcoal/40 border border-forest/10 focus:outline-none focus:border-gold transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.1}>
                <div className="h-full">
                  <ProductCard product={p} />
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-10 sm:p-14 border border-forest/10 text-center max-w-lg mx-auto shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-gold/15 text-gold mx-auto flex items-center justify-center mb-4">
              <Search size={24} />
            </div>
            <h3 className="font-serif text-xl font-bold text-forest mb-2">No Products Found</h3>
            <p className="text-sm text-charcoal/60 mb-6">We couldn't find any spices matching your search.</p>
            <button onClick={clearAllFilters} className="btn-primary text-sm py-2.5 px-6">
              Clear Search
            </button>
          </div>
        )}

        {/* --- THE MASTER CERTIFICATE WITH STAMP --- */}
        <div id="master-certificate" className="mt-24 pt-16 border-t border-forest/10 flex flex-col items-center justify-center">
          
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-forest text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                <Shield size={14} className="text-gold" />
                Official Verification
              </span>
              <h2 className="heading-lg text-forest">
                Master Certificate of Analysis
              </h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-4 rounded-full" />
              <p className="text-charcoal/70 text-sm sm:text-base mt-4 leading-relaxed">
                Complete laboratory transparency for our flagship batch. Every claim we make is backed by Kalyani Laboratories.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="relative max-w-4xl w-full mx-auto">
              
              {/* Glow behind certificate */}
              <div className="absolute inset-0 rounded-[2.5rem] bg-gold/15 blur-2xl pointer-events-none" />

              <div className="relative bg-white rounded-[2.5rem] border-2 border-gold/30 shadow-2xl overflow-hidden z-10">
                
                {/* 3D STAMP ANIMATION */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={stampVariants}
                  className="absolute right-4 sm:right-12 top-24 sm:top-28 pointer-events-none select-none z-30 opacity-95 mix-blend-multiply"
                >
                  <div className="relative flex items-center justify-center w-28 h-28 sm:w-36 sm:h-36 rounded-full border-[5px] border-emerald-600/80 text-emerald-700 bg-emerald-50/20 backdrop-blur-sm shadow-sm">
                    <div className="absolute inset-1.5 border-2 border-dashed border-emerald-600/60 rounded-full" />
                    <div className="text-center flex flex-col items-center justify-center">
                      <ShieldCheck size={28} className="mb-1" />
                      <span className="font-playfair font-black text-lg sm:text-xl tracking-widest uppercase leading-none">Passed</span>
                      <span className="text-[8px] sm:text-[10px] font-bold tracking-wider mt-1 border-t border-emerald-600/40 pt-1">FSSAI PARAMETERS</span>
                    </div>
                  </div>
                </motion.div>

                {/* Certificate Top Banner */}
                <div className="bg-forest-dark px-6 sm:px-10 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-b-4 border-gold relative z-10">
                  <div className="flex items-center gap-4 text-center sm:text-left">
                    <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold shrink-0">
                      <Hexagon size={24} />
                    </div>
                    <div>
                      <h3 className="font-playfair text-xl sm:text-2xl font-bold text-cream">
                        Kalyani Laboratories
                      </h3>
                      <p className="text-gold text-[10px] sm:text-xs tracking-widest uppercase font-mono font-semibold mt-1">
                        Quality Analysis Report
                      </p>
                    </div>
                  </div>

                  <div className="text-center sm:text-right shrink-0">
                    <span className="inline-block bg-white/10 text-gold border border-gold/30 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider">
                      BATCH: {LAB_REPORT.batch}
                    </span>
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="p-6 sm:p-10 relative z-10">
                  <div className="text-center mb-10 pb-6 border-b border-forest/10">
                    <span className="text-[10px] font-mono text-gold-dark uppercase tracking-widest block font-bold mb-1">
                      Tested Product
                    </span>
                    <h4 className="font-playfair text-2xl sm:text-3xl font-bold text-forest">
                      Kandhamal Haldi (Turmeric Powder)
                    </h4>
                    <p className="text-charcoal/60 uppercase tracking-[0.2em] text-[10px] font-semibold mt-2">
                      Sourced from Kandhamal, Odisha
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
                    
                    {/* Left Column: Metrics */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-forest/10 pb-3">
                        <span className="text-charcoal/60 text-sm font-medium">Overall Result</span>
                        <span className="font-semibold text-emerald-700 text-xs bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1.5">
                          <CheckCircle2 size={14} className="text-emerald-600" /> PASS
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-forest/10 pb-3">
                        <span className="text-charcoal/60 text-sm font-medium">Curcuminoid Level</span>
                        <span className="font-playfair font-bold text-forest text-base">{LAB_REPORT.curcuminoid}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-forest/10 pb-3">
                        <span className="text-charcoal/60 text-sm font-medium">Lead Chromate</span>
                        <span className="font-semibold text-forest text-sm">{LAB_REPORT.leadChromate}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-forest/10 pb-3">
                        <span className="text-charcoal/60 text-sm font-medium">Heavy Metals</span>
                        <span className="font-semibold text-forest text-sm">Within Permissible Limit</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-forest/10 pb-3">
                        <span className="text-charcoal/60 text-sm font-medium">Report Date</span>
                        <span className="font-medium text-charcoal/70 text-sm font-mono">{LAB_REPORT.date}</span>
                      </div>
                    </div>

                    {/* Right Column: Tests List */}
                    <div className="bg-cream/60 rounded-2xl p-6 border border-forest/10 shadow-sm relative z-20">
                      <div className="flex items-center justify-between mb-5">
                        <h5 className="text-xs font-bold uppercase tracking-wider text-forest flex items-center gap-2">
                          <FlaskConical size={16} className="text-gold" /> 
                          <span>Tests Conducted</span>
                        </h5>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {LAB_REPORT.tests.map((test, idx) => (
                          <div 
                            key={idx}
                            className="flex items-center gap-2 text-sm text-forest/90 bg-white p-2.5 rounded-lg border border-forest/5 shadow-sm"
                          >
                            <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                            <span className="truncate">{test}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Bottom Actions */}
                  <div className="mt-10 pt-6 border-t border-forest/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full border-2 border-dashed border-gold flex items-center justify-center bg-gold/10 shrink-0">
                        <Award className="text-gold-dark" size={20} />
                      </div>
                      <div>
                        <p className="font-playfair font-bold text-forest text-base">Verified & Cleared</p>
                        <p className="text-xs text-charcoal/60">Kalyani Laboratories, Bhubaneswar</p>
                      </div>
                    </div>

                    <button
                      onClick={handleDownloadReport}
                      className={`inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 w-full sm:w-auto shadow-xl ${
                        downloadSuccess
                          ? "bg-emerald-600 text-white shadow-emerald-600/30"
                          : "bg-forest hover:bg-forest-dark text-cream shadow-forest/20 hover:-translate-y-0.5"
                      }`}
                    >
                      {downloadSuccess ? (
                        <>
                          <Check size={18} className="stroke-[3]" />
                          <span>Downloaded!</span>
                        </>
                      ) : (
                        <>
                          <Download size={18} className="text-gold" />
                          <span>Download Report (PDF)</span>
                          <ExternalLink size={14} className="text-cream/70" />
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </div>
  );
}