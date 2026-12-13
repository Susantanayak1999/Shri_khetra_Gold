import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Search,
  FlaskConical,
  Shield,
  X,
  ChevronRight,
  Download
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import ScrollReveal from "../components/ScrollReveal";
import { PRODUCTS, LAB_REPORT } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

/* ------------------------------------------------------------------
   BEFORE LAUNCH, CHECK:
   - LAB_REPORT.sampleId / LAB_REPORT.date in siteData.js must match the
     Kalyani PDF exactly. If the PDF's "Report No." and "Sample ID" are
     different numbers, add a separate reportNo field and use that below.
   - The PDF must exist at LAB_REPORT.pdf (e.g. /public/lab-report/SGM-HAL-001.pdf).
------------------------------------------------------------------- */

export default function Products() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All Products" },
    { id: "live", label: "In Stock" },
    { id: "soon", label: "Coming Soon" }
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

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
  };

  return (
    <div className="bg-cream min-h-screen pt-20 sm:pt-28 pb-24 relative overflow-hidden text-charcoal">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-max px-4 sm:px-6 relative z-10">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-medium text-forest/60">
          <Link to="/" className="hover:text-forest transition-colors">Home</Link>
          <ChevronRight size={12} className="text-forest/30" />
          <span className="text-forest font-semibold">Shop</span>
        </nav>

        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-3">
              <Sparkles size={13} className="text-gold" /> {t?.products?.title || "Our Products"}
            </span>
            <h1 className="heading-xl text-forest mt-1">{t?.products?.allProducts || "All Products"}</h1>
            <div className="flex items-center justify-center gap-2 mt-4 mb-5">
              <span className="h-px w-10 bg-gold/50" />
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="h-px w-10 bg-gold/50" />
            </div>
            <p className="text-charcoal/75 text-base leading-relaxed max-w-2xl mx-auto">
              Turmeric from Kandhamal, Odisha, bought through a local cooperative. Ground in small batches
              at a local mill and lab tested.
            </p>
          </div>
        </ScrollReveal>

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
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2.5 bg-cream/70 rounded-full text-sm text-charcoal placeholder-charcoal/40 border border-forest/10 focus:outline-none focus:border-gold transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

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
            <p className="text-sm text-charcoal/60 mb-6">We couldn't find any products matching your search.</p>
            <button onClick={clearAllFilters} className="btn-primary text-sm py-2.5 px-6">Clear Search</button>
          </div>
        )}

        {/* Price and label note (needed for online food selling) */}
        <p className="mt-8 text-center text-xs text-charcoal/60 max-w-xl mx-auto">
          All prices are MRP, inclusive of all taxes. Net quantity and best before date are printed on every pouch.
          Orders are confirmed on WhatsApp.
        </p>

        {/* ---------------- LAB REPORT SUMMARY ---------------- */}
        <div
          id="master-certificate"
          className="mt-24 pt-16 border-t border-forest/10 flex flex-col items-center justify-center"
        >
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-forest text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                <Shield size={14} className="text-gold" /> Lab Report Summary
              </span>
              <h2 className="heading-lg text-forest">Batch Test Results</h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-4 rounded-full" />
              <p className="text-charcoal/70 text-sm sm:text-base mt-4 leading-relaxed">
                This is our summary of the lab report for our first batch. You can download the original
                report below and check every number yourself.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="relative max-w-4xl w-full mx-auto">
              <div className="absolute inset-0 rounded-[2.5rem] bg-gold/15 blur-2xl pointer-events-none" />
              <div className="relative bg-white rounded-[2.5rem] border-2 border-gold/30 shadow-2xl overflow-hidden z-10">
                <div className="bg-forest-dark px-6 sm:px-10 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-b-4 border-gold relative z-10">
                  <div className="flex items-center gap-4 text-center sm:text-left">
                    <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold shrink-0">
                      <FlaskConical size={24} />
                    </div>
                    <div>
                      <h3 className="font-playfair text-xl sm:text-2xl font-bold text-cream">
                        Lab Report Summary
                      </h3>
                      <p className="text-gold text-[10px] sm:text-xs tracking-widest uppercase font-mono font-semibold mt-1">
                        Prepared by Shrikhetra from the lab report
                      </p>
                    </div>
                  </div>
                  <div className="text-center sm:text-right shrink-0">
                    <span className="inline-block bg-white/10 text-gold border border-gold/30 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider">
                      BATCH: {LAB_REPORT.batch}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-10 relative z-10">
                  <div className="text-center mb-10 pb-6 border-b border-forest/10">
                    <span className="text-[10px] font-mono text-gold-dark uppercase tracking-widest block font-bold mb-1">
                      Tested Product
                    </span>
                    <h4 className="font-playfair text-2xl sm:text-3xl font-bold text-forest">
                      Kandhamal Haldi (Turmeric Powder)
                    </h4>
                    <p className="text-charcoal/60 uppercase tracking-[0.2em] text-[10px] font-semibold mt-2">
                      Report No: {LAB_REPORT.sampleId} · Date: {LAB_REPORT.date}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3 border-b border-forest/10 pb-3">
                        <span className="text-charcoal/60 text-sm font-medium">FSSAI quality parameters</span>
                        <span className="font-semibold text-emerald-700 text-xs bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1.5">
                          <CheckCircle2 size={14} className="text-emerald-600" /> PASS
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-b border-forest/10 pb-3">
                        <span className="text-charcoal/60 text-sm font-medium">Curcuminoid</span>
                        <span className="font-playfair font-bold text-forest text-base">
                          {LAB_REPORT.curcuminoid}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-b border-forest/10 pb-3">
                        <span className="text-charcoal/60 text-sm font-medium">
                          Lead Chromate (added yellow colour)
                        </span>
                        <span className="font-semibold text-forest text-sm">{LAB_REPORT.leadChromate}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-b border-forest/10 pb-3">
                        <span className="text-charcoal/60 text-sm font-medium">Heavy Metals</span>
                        <span className="font-semibold text-forest text-sm">Within permissible limit</span>
                      </div>
                    </div>

                    <div className="bg-cream/60 rounded-2xl p-6 border border-forest/10 shadow-sm relative z-20">
                      <div className="flex items-center justify-between mb-5">
                        <h5 className="text-xs font-bold uppercase tracking-wider text-forest flex items-center gap-2">
                          <FlaskConical size={16} className="text-gold" /> <span>Tests Conducted</span>
                        </h5>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {LAB_REPORT.tests.map((test, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-sm text-forest/90 bg-white p-2.5 rounded-lg border border-forest/5 shadow-sm"
                          >
                            <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                            <span>{test}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="mt-8 text-xs text-charcoal/55 leading-relaxed">
                    These results are for the sample tested from Batch {LAB_REPORT.batch}. Every new batch
                    will have its own report and batch number.
                  </p>

                  <div className="mt-8 pt-6 border-t border-forest/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div>
                      <p className="font-playfair font-bold text-forest text-base">Tested by</p>
                      <p className="text-xs text-charcoal/60">Kalyani Laboratories Pvt. Ltd., Bhubaneswar</p>
                    </div>

                    <a
                      href={LAB_REPORT.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 w-full sm:w-auto shadow-xl bg-forest hover:bg-forest-dark text-cream shadow-forest/20 hover:-translate-y-0.5"
                    >
                      <Download size={18} className="text-gold" />
                      <span>Original Lab Report (PDF)</span>
                      <ExternalLink size={14} className="text-cream/70" />
                    </a>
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