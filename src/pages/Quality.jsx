import { useState } from "react";
import { FileText, CheckCircle2, ShieldCheck, FlaskConical, Download, ExternalLink, Award, Eye, Info } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import { LAB_REPORT } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

/* ------------------------------------------------------------------
   UPDATE WHEN A NEW BATCH IS TESTED:
   - Add the new batch number to KNOWN_BATCHES only after its own lab
     report is on the website (e.g. "SGM-HAL-002").
   - LAB_REPORT.sampleId / date / pdf in siteData.js must match the PDF.
------------------------------------------------------------------- */
const KNOWN_BATCHES = ["SGM-HAL-001"];

// Results for the tested batch (match these to the PDF)
const keyResults = [
  {
    parameter: "Curcuminoid",
    result: "2.20%",
    note: "FSSAI minimum: 2.0%"
  },
  {
    parameter: "Lead Chromate (added yellow colour)",
    result: "Not Detected",
    note: "Not permitted in turmeric"
  },
  {
    parameter: "Heavy Metals",
    result: "Within limit",
    note: "FSSAI permissible limits"
  },
  {
    parameter: "Aflatoxin",
    result: "Pass",
    note: "As per lab report"
  }
];

// What each test checks (no photos, no results: just plain explanations)
const testsDone = [
  { name: "Curcuminoid", checks: "The natural yellow colour compound in turmeric. FSSAI sets a minimum." },
  { name: "Lead Chromate", checks: "Checks for added yellow colour, an illegal adulterant." },
  { name: "Heavy Metals", checks: "Checks that metal contaminants are within permissible limits." },
  { name: "Aflatoxin", checks: "Checks for a toxin that can form from mould." },
  { name: "Moisture & Ash", checks: "Checks dryness and sand or dirt content." },
  { name: "Microbiology", checks: "Checks microbial safety, as listed in the lab report." }
];

export default function Quality() {
  const { t } = useLanguage();
  const [batchSearch, setBatchSearch] = useState("");
  const [batchResult, setBatchResult] = useState(null); // null | "found" | "notfound"
  const [checkedBatch, setCheckedBatch] = useState("");

  const handleBatchLookup = (e) => {
    e.preventDefault();
    const code = batchSearch.trim().toUpperCase();
    if (!code) {
      setBatchResult(null);
      return;
    }
    setCheckedBatch(code);
    setBatchResult(KNOWN_BATCHES.includes(code) ? "found" : "notfound");
  };

  const notes = [t?.quality?.note1, t?.quality?.note2, t?.quality?.note3, t?.quality?.note4];

  return (
    <div className="bg-cream min-h-screen pt-28 pb-24 relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 right-10 w-[550px] h-[550px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="absolute top-1/3 -left-20 w-[500px] h-[500px] bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-max px-4 sm:px-6 relative z-10">
        {/* ---------------- HEADER ---------------- */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-3">
              <FlaskConical size={14} className="text-gold" /> {t?.quality?.badge || "Quality & Lab Reports"}
            </span>
            <h1 className="heading-xl text-forest mt-1">{t?.quality?.title}</h1>
            <div className="flex items-center justify-center gap-2 mt-4 mb-5">
              <span className="h-px w-10 bg-gold/50" />
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="h-px w-10 bg-gold/50" />
            </div>
            <p className="text-charcoal/75 text-base md:text-lg leading-relaxed">{t?.quality?.desc}</p>
            <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 p-2 bg-white rounded-2xl border border-forest/10 shadow-sm text-xs">
              <span className="px-3 py-1 rounded-xl bg-forest text-gold font-bold flex items-center gap-1.5">
                <Award size={13} /> Lab Tested
              </span>
              <span className="font-semibold text-charcoal">{LAB_REPORT.lab}</span>
              <span className="text-charcoal/30">•</span>
              <span className="text-forest font-mono font-bold">Batch: {LAB_REPORT.batch}</span>
              <span className="text-charcoal/30">•</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 size={13} /> Passes FSSAI quality parameters
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* ---------------- KEY RESULTS ---------------- */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyResults.map((item, idx) => (
              <ScrollReveal key={item.parameter} delay={idx * 0.1}>
                <div className="h-full bg-white rounded-3xl p-6 sm:p-7 border border-forest/10 shadow-sm flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal/50">Test</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                        <CheckCircle2 size={11} /> Pass
                      </span>
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-forest leading-snug">{item.parameter}</h3>
                    <div className="my-4 p-4 rounded-2xl bg-cream/70 border border-forest/5 text-center">
                      <span className="text-[10px] uppercase tracking-wider text-charcoal/50 block">Result</span>
                      <span className="font-playfair text-2xl font-bold text-forest block mt-0.5">{item.result}</span>
                    </div>
                    <p className="text-xs text-charcoal/60 leading-relaxed">{item.note}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-charcoal/55 max-w-2xl mx-auto leading-relaxed">
            Results are for the tested sample of Batch {LAB_REPORT.batch}. Every new batch will have its own
            report and batch number.
          </p>
        </section>

        {/* ---------------- WHAT WAS TESTED ---------------- */}
        <section className="mb-24">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest/5 text-forest text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                <Eye size={13} className="text-gold" /> Lab Testing
              </span>
              <h2 className="heading-lg text-forest">How Our Turmeric Was Tested</h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-3 rounded-full" />
              <p className="text-charcoal/70 text-sm md:text-base mt-3">
                These are the tests done on Batch {LAB_REPORT.batch} at Kalyani Laboratories, Bhubaneswar.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testsDone.map((test, idx) => (
              <ScrollReveal key={test.name} delay={idx * 0.08}>
                <div className="bg-white rounded-3xl p-6 border border-forest/10 shadow-sm flex flex-col h-full">
                  <h4 className="font-playfair text-base font-bold text-forest leading-snug">{test.name}</h4>
                  <p className="text-sm text-charcoal/65 mt-2 leading-relaxed flex-grow">{test.checks}</p>
                  <div className="pt-4 mt-4 border-t border-forest/5 flex items-center justify-between text-[11px] text-forest/70 font-semibold">
                    <span>Tested by Kalyani Laboratories</span>
                    <CheckCircle2 size={14} className="text-emerald-600" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ---------------- ORIGINAL REPORT + BATCH CHECK ---------------- */}
        <section className="mb-20 relative">
          <ScrollReveal>
            <div className="bg-forest text-cream rounded-[2.5rem] p-8 sm:p-12 lg:p-14 border border-gold/30 shadow-2xl relative overflow-hidden">
              <div aria-hidden="true" className="absolute top-0 right-0 w-[450px] h-[450px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />
              <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-semibold tracking-wider uppercase">
                    <FileText size={14} /> Original Report
                  </span>
                  <h2 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold text-cream">
                    {t?.quality?.reportTitle || "Lab Report Summary"}
                  </h2>
                  <p className="text-cream/80 text-sm sm:text-base leading-relaxed max-w-xl font-light">
                    {t?.quality?.reportDesc}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-cream/70 font-mono">
                    <span className="bg-white/5 px-2 py-1 rounded">Report No: {LAB_REPORT.sampleId}</span>
                    <span>•</span>
                    <span>Date: {LAB_REPORT.date}</span>
                  </div>
                </div>
                <div className="lg:col-span-4 text-center lg:text-right mt-6 lg:mt-0 relative z-20">
                  <a
                    href={LAB_REPORT.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold bg-gold text-forest hover:bg-cream hover:text-forest shadow-xl px-8 py-4 text-base font-bold transition-all inline-flex items-center gap-2"
                  >
                    <Download size={18} />
                    <span>Original Lab Report (PDF)</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-gold/20 relative z-10">
                <form onSubmit={handleBatchLookup} className="max-w-xl mx-auto text-center">
                  <label htmlFor="batch-input" className="text-xs uppercase font-bold tracking-wider text-gold block mb-2">
                    Check Your Pouch's Batch Number
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="batch-input"
                      type="text"
                      value={batchSearch}
                      onChange={(e) => setBatchSearch(e.target.value)}
                      placeholder="Enter batch number (e.g. SGM-HAL-001)"
                      className="flex-grow px-5 py-3 rounded-full bg-white/10 border border-gold/30 text-cream placeholder-cream/40 text-sm font-mono outline-none focus:border-gold transition-colors"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-gold text-forest font-bold text-sm hover:bg-cream transition-colors cursor-pointer"
                    >
                      Find Report
                    </button>
                  </div>

                  {batchResult === "found" && (
                    <div className="mt-3 text-xs text-emerald-400 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-emerald-400/10 py-2 px-3 rounded-lg border border-emerald-400/20">
                      <CheckCircle2 size={13} />
                      <span>
                        Report found for Batch <strong>{checkedBatch}</strong>. Tested at Kalyani Laboratories.
                      </span>
                      <a
                        href={LAB_REPORT.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2 font-semibold"
                      >
                        View Report
                      </a>
                    </div>
                  )}
                  {batchResult === "notfound" && (
                    <div className="mt-3 text-xs text-rose-300 flex items-center justify-center gap-1.5 bg-rose-400/10 py-2 px-3 rounded-lg border border-rose-400/20">
                      <Info size={13} />
                      <span>
                        We couldn't find this batch number. Please check the number on your pouch, or send us a
                        photo on WhatsApp.
                      </span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ---------------- WHAT WE PROMISE ---------------- */}
        <section className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-forest/10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-bl-full pointer-events-none" />
              <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                <div className="md:w-1/3">
                  <div className="w-14 h-14 rounded-2xl bg-forest text-gold flex items-center justify-center mb-5 shadow-lg shadow-forest/20">
                    <ShieldCheck size={28} />
                  </div>
                  {/* The title already says "What we promise, and what we don't claim",
                      so the repeated subtitle line was removed. */}
                  <h3 className="font-playfair text-2xl font-bold text-forest leading-tight">
                    {t?.quality?.notesTitle}
                  </h3>
                </div>
                <div className="md:w-2/3 space-y-4">
                  {notes.filter(Boolean).map((note, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-cream/50 border border-forest/5">
                      <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={16} className="text-gold" />
                      </div>
                      <p className="text-sm text-charcoal/80 leading-relaxed font-medium">{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </div>
  );
}
