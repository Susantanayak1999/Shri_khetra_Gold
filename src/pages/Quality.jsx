import {
  FileText,
  CheckCircle2,
  ShieldCheck,
  FlaskConical,
  Download,
  ExternalLink,
  Award,
  Eye,
  Sparkles,
  ShieldAlert,
  Scale,
  Droplets,
  Microscope,
  Leaf,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import { useAdminData } from "../context/AdminDataContext";
import { useLanguage } from "../context/LanguageContext";

const PDF_PATH = "/lab-report/Lab_report_PDF.pdf";

const DEFAULT_LAB_REPORT = {
  lab: "Kalyani Laboratories, Bhubaneswar",
  batch: "N/A",
  sampleId: "N/A",
  date: "N/A",
};

const keyResults = [
  {
    parameter: "Curcuminoid",
    result: "2.20%",
    note: "FSSAI minimum: 2.0%",
    highlightPercent: 78,
  },
  {
    parameter: "Lead Chromate (added yellow colour)",
    result: "Not Detected",
    note: "Not permitted in turmeric",
  },
  {
    parameter: "Heavy Metals",
    result: "Within limit",
    note: "FSSAI permissible limits",
  },
  {
    parameter: "Aflatoxin",
    result: "Pass",
    note: "As per lab report",
  },
];

const testsDone = [
  {
    name: "Curcuminoid",
    checks: "The natural yellow colour compound in turmeric. FSSAI sets a minimum.",
    icon: Sparkles,
  },
  {
    name: "Lead Chromate",
    checks: "Checks for added yellow colour, an illegal adulterant.",
    icon: ShieldAlert,
  },
  {
    name: "Heavy Metals",
    checks: "Checks that metal contaminants are within permissible limits.",
    icon: Scale,
  },
  {
    name: "Aflatoxin",
    checks: "Checks for a toxin that can form from mould.",
    icon: Leaf,
  },
  {
    name: "Moisture & Ash",
    checks: "Checks dryness and sand or dirt content.",
    icon: Droplets,
  },
  {
    name: "Microbiology",
    checks: "Checks microbial safety, as listed in the lab report.",
    icon: Microscope,
  },
];

const promises = [
  {
    title: "Single ingredient: Turmeric only",
    text: "No added colour, no preservatives, no fillers.",
  },
  {
    title: "Batch-wise lab testing",
    text: "Every batch is tested before we pack or ship.",
  },
  {
    title: "Real numbers, not marketing numbers",
    text: "We show the exact Curcuminoid value from the lab report.",
  },
  {
    title: "Full public PDF report",
    text: "Download and verify every result yourself.",
  },
];

const transparency = [
  {
    title: "Exact lab numbers, not marketing numbers",
    text: "We share the real Curcuminoid value from the lab report — 2.20% (FSSAI minimum is 2.0%).",
  },
  {
    title: "Honest about sourcing & process",
    text: "Turmeric from Kandhamal, ground at a local mill in Kendrapara. We explain every step.",
  },
  {
    title: "Clear about what we test",
    text: "Every batch is tested for Curcuminoid, Lead Chromate, Heavy Metals, Aflatoxin, Moisture, Ash, and Microbiology.",
  },
  {
    title: "One ingredient — nothing hidden",
    text: "No added colour, no preservatives, no fillers. Just turmeric, batch after batch.",
  },
];

const cardEase = [0.22, 1, 0.36, 1];

export default function Quality() {
  const { t } = useLanguage();
  const adminData = useAdminData();
  const LAB_REPORT = { ...DEFAULT_LAB_REPORT, ...(adminData?.labReport ?? {}) };
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="bg-cream min-h-screen pt-28 pb-24 relative overflow-hidden">
      {/* Ambient breathing background glows */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.08, 1], opacity: [0.45, 0.75, 0.45] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-10 w-[550px] h-[550px] bg-gold/10 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.1, 1], opacity: [0.35, 0.65, 0.35] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute top-1/3 -left-20 w-[500px] h-[500px] bg-forest/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="container-max px-4 sm:px-6 relative z-10">
        {/* HEADER */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest/5 border border-forest/10 text-xs font-semibold tracking-[0.25em] text-forest uppercase mb-3">
              <FlaskConical size={14} className="text-gold" />
              {t?.quality?.badge || "Quality & Lab Reports"}
            </span>
            <h1 className="heading-xl text-forest mt-1">
              {t?.quality?.title || "Pure Turmeric, Verified by Science"}
            </h1>
            <div className="flex items-center justify-center gap-2 mt-4 mb-5">
              <motion.span
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: cardEase }}
                className="h-px w-10 bg-gold/50 origin-right"
              />
              <span className="w-2 h-2 rounded-full bg-gold" />
              <motion.span
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: cardEase }}
                className="h-px w-10 bg-gold/50 origin-left"
              />
            </div>
            <p className="text-charcoal/75 text-base md:text-lg leading-relaxed">
              {t?.quality?.desc ||
                "Every batch is independently tested at an accredited laboratory so you know exactly what goes into your kitchen."}
            </p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 p-2.5 px-3.5 bg-white/90 backdrop-blur-sm rounded-2xl border border-forest/10 shadow-sm text-xs"
            >
              <span className="px-3 py-1 rounded-xl bg-forest text-gold font-bold flex items-center gap-1.5">
                <Award size={13} /> Lab Tested
              </span>
              <span className="font-semibold text-charcoal">{LAB_REPORT.lab}</span>
              <span className="text-charcoal/30 hidden sm:inline">•</span>
              <span className="text-forest font-mono font-bold">
                Batch: {LAB_REPORT.batch}
              </span>
              <span className="text-charcoal/30 hidden sm:inline">•</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 size={13} /> Passes FSSAI quality parameters
              </span>
            </motion.div>
          </div>
        </ScrollReveal>

        {/* KEY RESULTS — aligned heights & bottom-anchored notes */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyResults.map((item, idx) => (
              <motion.div
                key={item.parameter}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: cardEase,
                }}
                className="h-full bg-white rounded-3xl p-6 sm:p-7 border border-forest/10 hover:border-gold/50 shadow-sm hover:shadow-xl transition-[box-shadow,border-color] duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Row: Badge + Title */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal/50">
                      Test #{idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        {!prefersReducedMotion && (
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        )}
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                      </span>
                      Pass
                    </span>
                  </div>

                  {/* Fixed min-height so Result boxes align horizontally */}
                  <h3 className="font-playfair text-lg font-bold text-forest leading-snug min-h-[3.25rem] flex items-start">
                    {item.parameter}
                  </h3>
                </div>

                {/* Middle: Uniform Result Box */}
                <div className="my-4 p-4 rounded-2xl bg-cream/70 border border-forest/5 group-hover:border-gold/30 transition-colors text-center min-h-[104px] flex flex-col items-center justify-center">
                  <span className="text-[10px] uppercase tracking-wider text-charcoal/50 block">
                    Result
                  </span>
                  <span className="font-playfair text-2xl font-bold text-forest block mt-0.5">
                    {item.result}
                  </span>

                  {item.highlightPercent && (
                    <div className="mt-2.5 w-full max-w-[160px]">
                      <div className="h-1.5 w-full bg-forest/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={prefersReducedMotion ? false : { width: 0 }}
                          whileInView={{ width: `${item.highlightPercent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: 0.25, ease: cardEase }}
                          className="h-full bg-gradient-to-r from-forest to-gold rounded-full"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom: Anchored Note + Hover Accent */}
                <div className="pt-3 border-t border-forest/5">
                  <p className="text-xs text-charcoal/65 leading-relaxed">{item.note}</p>
                  <div className="mt-3 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-gold to-forest/40 rounded-full transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-charcoal/55 max-w-2xl mx-auto leading-relaxed">
            Results are for the tested sample of Batch {LAB_REPORT.batch}. Every new batch will
            have its own report and batch number.
          </p>
        </section>

        {/* WHAT WAS TESTED */}
        <section className="mb-24">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest/5 text-forest text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                <Eye size={13} className="text-gold" /> Lab Testing
              </span>
              <h2 className="heading-lg text-forest">How Our Turmeric Was Tested</h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-3 rounded-full" />
              <p className="text-charcoal/70 text-sm md:text-base mt-3">
                These are the tests done on Batch {LAB_REPORT.batch} at {LAB_REPORT.lab}.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testsDone.map((test, idx) => {
              const Icon = test.icon;
              return (
                <ScrollReveal key={test.name} delay={idx * 0.08}>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="bg-white rounded-3xl p-6 border border-forest/10 hover:border-gold/40 shadow-sm hover:shadow-md transition-[box-shadow,border-color] duration-300 flex flex-col h-full group"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-2xl bg-cream border border-forest/10 flex items-center justify-center text-forest group-hover:bg-forest group-hover:text-gold transition-colors duration-300">
                        <Icon size={18} />
                      </div>
                      <h4 className="font-playfair text-base font-bold text-forest leading-snug">
                        {test.name}
                      </h4>
                    </div>

                    <p className="text-sm text-charcoal/65 leading-relaxed flex-grow">
                      {test.checks}
                    </p>

                    <div className="pt-4 mt-4 border-t border-forest/5 flex items-center justify-between text-[11px] text-forest/70 font-semibold">
                      <span>Tested by {LAB_REPORT.lab.split(",")[0]}</span>
                      <CheckCircle2 size={14} className="text-emerald-600" />
                    </div>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* ORIGINAL REPORT */}
        <section className="mb-20 relative">
          <ScrollReveal>
            <div className="bg-forest text-cream rounded-[2.5rem] p-8 sm:p-12 lg:p-14 border border-gold/30 shadow-2xl relative overflow-hidden">
              {/* Subtle dot-grid texture */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.07] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Clean decorative rings */}
              <div
                aria-hidden="true"
                className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full border border-gold/15 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -right-12 -bottom-12 w-56 h-56 rounded-full border border-gold/20 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-[420px] h-[420px] bg-gold/10 rounded-full blur-3xl pointer-events-none"
              />

              <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-semibold tracking-wider uppercase">
                    <FileText size={14} /> Original Report
                  </span>
                  <h2 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold text-cream">
                    {t?.quality?.reportTitle || "Lab Report Summary"}
                  </h2>
                  <p className="text-cream/80 text-sm sm:text-base leading-relaxed max-w-xl font-light">
                    {t?.quality?.reportDesc ||
                      "Inspect the complete, unedited laboratory certificate of analysis for this batch."}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-cream/70 font-mono">
                    <span className="bg-white/10 px-2.5 py-1 rounded-lg">
                      Report No: {LAB_REPORT.sampleId}
                    </span>
                    <span>•</span>
                    <span>Date: {LAB_REPORT.date}</span>
                  </div>
                </div>

                <div className="lg:col-span-4 text-center lg:text-right mt-6 lg:mt-0 relative z-20">
                  <motion.a
                    href={PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    className="inline-flex items-center gap-2.5 bg-gold text-forest hover:bg-gold/90 shadow-xl px-8 py-4 rounded-full text-base font-bold transition-colors duration-200"
                  >
                    <Download size={18} />
                    <span>Original Lab Report (PDF)</span>
                    <ExternalLink size={14} />
                  </motion.a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* TRANSPARENCY */}
        <section className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest/5 text-forest text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                <ShieldCheck size={13} className="text-gold" /> Transparency
              </span>
              <h2 className="heading-lg text-forest">Honest by Design</h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-3 rounded-full" />
              <p className="text-charcoal/70 text-sm sm:text-base mt-3">
                Everything we say is backed by verified facts from our batch report — nothing
                more, nothing less.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Our Promises */}
            <ScrollReveal>
              <div className="bg-white rounded-[2rem] p-8 border border-forest/10 shadow-lg h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-forest text-gold flex items-center justify-center shadow-md">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-forest">
                    What We Promise
                  </h3>
                </div>
                <ul className="space-y-4">
                  {promises.map((item, idx) => (
                    <motion.li
                      key={item.title}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-cream/60 border border-forest/5 hover:border-forest/15 transition-colors"
                    >
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-forest">{item.title}</p>
                        <p className="text-xs text-charcoal/65 mt-0.5 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Our Transparency */}
            <ScrollReveal delay={0.15}>
              <div className="bg-white rounded-[2rem] p-8 border border-forest/10 shadow-lg h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gold/20 text-gold border border-gold/40 flex items-center justify-center">
                    <ShieldCheck size={24} />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-forest">
                    How We Stay Honest
                  </h3>
                </div>
                <ul className="space-y-4">
                  {transparency.map((item, idx) => (
                    <motion.li
                      key={item.title}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-cream/60 border border-forest/5 hover:border-gold/30 transition-colors"
                    >
                      <CheckCircle2 size={18} className="text-gold shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-forest">{item.title}</p>
                        <p className="text-xs text-charcoal/65 mt-0.5 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </div>
  );
}
