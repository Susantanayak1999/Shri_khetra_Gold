import { Link } from "react-router-dom";
import { FlaskConical, FileText, ArrowRight, ShieldCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { LAB_REPORT } from "../data/siteData";

export default function LabSummary() {
  return (
    <section className="section-pad bg-forest relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container-max relative z-10">
        <ScrollReveal>
          <div className="bg-forest-dark border border-gold/30 rounded-3xl p-8 md:p-12 grid md:grid-cols-3 gap-10 items-center shadow-2xl relative overflow-hidden">
            
            {/* Subtle dot pattern on the card */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

            {/* Left Content */}
            <div className="md:col-span-2 relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <FlaskConical className="text-gold" size={24} />
                <span className="text-gold text-xs font-bold tracking-[0.25em] uppercase">Lab Verified</span>
              </div>
              
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-cream leading-tight">
                Turmeric Powder: <br className="hidden md:block" />
                <span className="text-gold">FSSAI quality parameters pass</span>
              </h2>
              
              <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-cream/80 bg-white/5 p-5 rounded-2xl border border-white/10">
                <p><span className="text-gold font-semibold">Lab:</span> {LAB_REPORT.lab}</p>
                <p><span className="text-gold font-semibold">Batch:</span> {LAB_REPORT.batch}</p>
                <p><span className="text-gold font-semibold">Curcuminoid:</span> {LAB_REPORT.curcuminoid}</p>
                <p><span className="text-gold font-semibold">Lead chromate:</span> {LAB_REPORT.leadChromate}</p>
              </div>
            </div>

            {/* Right Action Button */}
            <div className="md:col-span-1 relative z-10 flex flex-col items-center md:items-end justify-center">
              <Link 
                to="/quality" 
                className="group relative inline-flex items-center justify-center gap-2 bg-gold text-forest px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 hover:bg-yellow-400 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] w-full md:w-auto"
              >
                <FileText size={18} /> 
                <span>View Report</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <p className="text-[11px] text-cream/60 mt-3 flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-emerald-400" />
                Verified PDF Document
              </p>
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}