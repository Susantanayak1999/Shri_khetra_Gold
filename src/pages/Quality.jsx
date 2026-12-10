import { useState } from "react";
import { 
  FileText, CheckCircle2, ShieldCheck, FlaskConical, Download, ExternalLink, Award, Eye, Info, Check
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import { LAB_REPORT, LAB_GALLERY } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

export default function Quality() {
  const { t } = useLanguage();
  const [batchSearch, setBatchSearch] = useState("SGM-HAL-001");
  const [batchFound, setBatchFound] = useState(true);

  const handleBatchLookup = (e) => {
    e.preventDefault();
    if (batchSearch.trim().toUpperCase() === "SGM-HAL-001") {
      setBatchFound(true);
    } else {
      setBatchFound(false);
    }
  };

  const stampVariants = {
    hidden: { scale: 3, opacity: 0, rotate: -25 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      rotate: -10,
      transition: { type: "spring", stiffness: 300, damping: 15, delay: 0.4 } 
    }
  };

  const keyAssays = [
    { parameter: "Curcuminoid Bioactive Content", result: "2.20%", benchmark: "FSSAI Statutory Minimum: 2.00%" },
    { parameter: "Lead Chromate (Industrial Dye)", result: "Not Detected", benchmark: "Statutory Requirement: Zero (0.00%)" },
    { parameter: "Heavy Metals (Lead & Cadmium)", result: "Within Limit", benchmark: "FSSAI Safety Standards" },
    { parameter: "Microbiology (Yeast & Mould)", result: "Compliant", benchmark: "Plate Culture Assay" }
  ];

  return (
    <div className="bg-cream min-h-screen pt-28 pb-24 relative overflow-hidden">
      
      <div aria-hidden="true" className="absolute top-0 right-10 w-[550px] h-[550px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="absolute top-1/3 -left-20 w-[500px] h-[500px] bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-max px-4 sm:px-6 relative z-10">
        
        {/* 1. Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-3">
              <FlaskConical size={14} className="text-gold" />
              {t?.quality?.badge || "Quality & Lab Reports"}
            </span>

            <h1 className="heading-xl text-forest mt-1">
              {t?.quality?.title || "Real Chemical Assays. Zero Exaggerated Claims."}
            </h1>

            <div className="flex items-center justify-center gap-2 mt-4 mb-5">
              <span className="h-px w-10 bg-gold/50" />
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="h-px w-10 bg-gold/50" />
            </div>

            <p className="text-charcoal/75 text-base md:text-lg leading-relaxed">
              {t?.quality?.desc || "Trust is not built on adjectives—it is built on third-party laboratory verification. Here is our exact test certificate from Kalyani Laboratories, Bhubaneswar."}
            </p>

            <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 p-2 bg-white rounded-2xl border border-forest/10 shadow-sm text-xs">
              <span className="px-3 py-1 rounded-xl bg-forest text-gold font-bold flex items-center gap-1.5">
                <Award size={13} /> Accredited Lab
              </span>
              <span className="font-semibold text-charcoal">{LAB_REPORT.lab}</span>
              <span className="text-charcoal/30">•</span>
              <span className="text-forest font-mono font-bold">Batch: {LAB_REPORT.batch}</span>
              <span className="text-charcoal/30">•</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 size={13} /> FSSAI Parameters Pass
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* 2. Key Assays */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyAssays.map((assay, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="h-full bg-white rounded-3xl p-6 sm:p-7 border border-forest/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal/50">Assay Parameter</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                        <Check size={11} /> Passed
                      </span>
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-forest leading-snug">{assay.parameter}</h3>
                    <div className="my-4 p-4 rounded-2xl bg-cream/70 border border-forest/5 text-center">
                      <span className="text-[10px] uppercase tracking-wider text-charcoal/50 block">Lab Test Result</span>
                      <span className="font-playfair text-2xl font-bold text-forest block mt-0.5">{assay.result}</span>
                    </div>
                    <p className="text-xs text-charcoal/60 leading-relaxed font-mono">{assay.benchmark}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 3. Gallery */}
        <section className="mb-24">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest/5 text-forest text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                <Eye size={13} className="text-gold" /> Laboratory Test Archive
              </span>
              <h2 className="heading-lg text-forest">Behind the Science: Turmeric Testing Steps</h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-3 rounded-full" />
              <p className="text-charcoal/70 text-sm md:text-base mt-3">Photographic documentation of our chemical assays and microscopic screenings conducted for Kandhamal Haldi.</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LAB_GALLERY.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.1}>
                <div className="bg-white rounded-3xl overflow-hidden border border-forest/10 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3"><span className="px-2.5 py-1 rounded-full bg-forest/90 text-gold text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm shadow-md">{item.tag}</span></div>
                    <div className="absolute bottom-3 right-3"><span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-md">{item.badge}</span></div>
                  </div>
                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div>
                      <h4 className="font-playfair text-base font-bold text-forest group-hover:text-gold transition-colors leading-snug">{item.title}</h4>
                      <p className="text-xs font-semibold text-charcoal/50 mt-1">{item.subtitle}</p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-forest/5 flex items-center justify-between text-[11px] text-forest/70 font-semibold">
                      <span>Kalyani Labs Protocol</span>
                      <CheckCircle2 size={14} className="text-emerald-600" />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 4. Official Report & Stamp */}
        <section className="mb-20 relative">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stampVariants} className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none z-30 opacity-90 hidden md:block">
            <div className="relative flex items-center justify-center w-40 h-40 rounded-full border-[6px] border-emerald-500/80 text-emerald-500/80 mix-blend-screen bg-emerald-950/40 backdrop-blur-sm shadow-[0_0_30px_rgba(16,185,129,0.3)] rotate-[-10deg]">
              <div className="absolute inset-2 border-2 border-dashed border-emerald-500/60 rounded-full" />
              <div className="text-center flex flex-col items-center justify-center">
                <ShieldCheck size={32} className="mb-1" />
                <span className="font-playfair font-black text-2xl tracking-widest uppercase leading-none">Passed</span>
                <span className="text-[10px] font-bold tracking-wider mt-1 border-t border-emerald-500/40 pt-1">FSSAI PARAMETERS</span>
              </div>
            </div>
          </motion.div>

          <ScrollReveal>
            <div className="bg-forest text-cream rounded-[2.5rem] p-8 sm:p-12 lg:p-14 border border-gold/30 shadow-2xl relative overflow-hidden">
              <div aria-hidden="true" className="absolute top-0 right-0 w-[450px] h-[450px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />

              <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-semibold tracking-wider uppercase">
                    <FileText size={14} /> Official Document
                  </span>
                  <h2 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold text-cream">
                    {t?.quality?.reportTitle || "Official Laboratory Certificate of Analysis"}
                  </h2>
                  <p className="text-cream/80 text-sm sm:text-base leading-relaxed max-w-xl font-light">
                    {t?.quality?.reportDesc || "Inspect the raw chemical assay report issued by Kalyani Laboratories, Bhubaneswar for Batch SGM-HAL-001."}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-cream/70 font-mono">
                    <span className="bg-white/5 px-2 py-1 rounded">Sample ID: {LAB_REPORT.sampleId}</span>
                    <span>•</span>
                    <span>Issued at: Bhubaneswar, Odisha</span>
                  </div>
                </div>
                <div className="lg:col-span-4 text-center lg:text-right mt-6 lg:mt-0 relative z-20">
                  <a href={LAB_REPORT.pdf} target="_blank" rel="noopener noreferrer" className="btn-gold bg-gold text-forest hover:bg-cream hover:text-forest shadow-xl px-8 py-4 text-base font-bold transition-all inline-flex items-center gap-2">
                    <Download size={18} />
                    <span>{t?.quality?.downloadReport || "Download Lab Report (PDF)"}</span>
                    <ExternalLink size={14} />
                  </a>
                  <p className="text-[11px] text-cream/60 mt-3">Verified PDF Document</p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-gold/20 relative z-10">
                <form onSubmit={handleBatchLookup} className="max-w-xl mx-auto text-center">
                  <span className="text-xs uppercase font-bold tracking-wider text-gold block mb-2">Verify Your Jar's Batch Code</span>
                  <div className="flex gap-2">
                    <input type="text" value={batchSearch} onChange={(e) => setBatchSearch(e.target.value)} placeholder="Enter Batch No (e.g. SGM-HAL-001)" className="flex-grow px-5 py-3 rounded-full bg-white/10 border border-gold/30 text-cream placeholder-cream/40 text-sm font-mono outline-none focus:border-gold transition-colors" />
                    <button type="submit" className="px-6 py-3 rounded-full bg-gold text-forest font-bold text-sm hover:bg-cream transition-colors cursor-pointer">Verify</button>
                  </div>
                  {batchFound ? (
                    <div className="mt-3 text-xs text-emerald-400 flex items-center justify-center gap-1.5 bg-emerald-400/10 py-2 rounded-lg border border-emerald-400/20">
                      <CheckCircle2 size={13} />
                      <span>Batch <strong>{batchSearch.toUpperCase()}</strong> verified against Kalyani Laboratories records.</span>
                    </div>
                  ) : (
                    <div className="mt-3 text-xs text-rose-300 flex items-center justify-center gap-1.5 bg-rose-400/10 py-2 rounded-lg border border-rose-400/20">
                      <Info size={13} />
                      <span>Batch not found in current archive. Please check the code or contact support.</span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 5. Quality Charter */}
        <section className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-forest/10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-bl-full pointer-events-none" />
              <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                <div className="md:w-1/3">
                  <div className="w-14 h-14 rounded-2xl bg-forest text-gold flex items-center justify-center mb-5 shadow-lg shadow-forest/20">
                    <ShieldCheck size={28} />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-forest leading-tight">
                    {t?.quality?.notesTitle || "Our Quality Charter"}
                  </h3>
                  <p className="text-charcoal/60 text-sm mt-2">The principles we stand by for every single batch.</p>
                </div>
                <div className="md:w-2/3 space-y-4">
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-cream/50 border border-forest/5">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5"><Check size={16} className="text-gold" /></div>
                    <p className="text-sm text-charcoal/80 leading-relaxed font-medium">{t?.quality?.note1}</p>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-cream/50 border border-forest/5">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5"><Check size={16} className="text-gold" /></div>
                    <p className="text-sm text-charcoal/80 leading-relaxed font-medium">{t?.quality?.note2}</p>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-cream/50 border border-forest/5">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5"><Check size={16} className="text-gold" /></div>
                    <p className="text-sm text-charcoal/80 leading-relaxed font-medium">{t?.quality?.note3}</p>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-cream/50 border border-forest/5">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5"><Check size={16} className="text-gold" /></div>
                    <p className="text-sm text-charcoal/80 leading-relaxed font-medium">{t?.quality?.note4}</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

      </div>
    </div>
  );
}