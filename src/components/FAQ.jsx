import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, HelpCircle } from "lucide-react";
import { FAQS, SITE } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

export default function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);

  const categories = ["General", "Quality", "Delivery", "Lab Results", "Legal", "Traceability"];

  return (
    <section className="section-pad bg-cream relative overflow-hidden min-h-screen pt-32">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-forest/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-max max-w-3xl relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-forest/10 text-xs font-bold tracking-[0.2em] text-forest uppercase mb-6 shadow-sm">
            <HelpCircle size={14} className="text-gold" />
            {t?.faqs?.badge || t?.faq?.badge || "Frequently Asked Questions"}
          </span>
          <h2 className="heading-xl text-forest">
            {t?.faqs?.title || "Your Questions, Answered"}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-5 mb-4">
            <span className="h-px w-12 bg-gold/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-gold" />
            <span className="h-px w-12 bg-gold/50" />
          </div>
          <p className="text-charcoal/60 text-base md:text-lg max-w-xl mx-auto">
            {t?.faqs?.desc || "Everything you need to know about our sourcing, quality standards, and how to get your hands on our pure spices."}
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div 
                key={i} 
                initial={false}
                animate={{ 
                  backgroundColor: isOpen ? "#ffffff" : "rgba(255,255,255,0.4)",
                  borderColor: isOpen ? "rgba(212,175,55,0.6)" : "rgba(31,42,36,0.08)",
                  boxShadow: isOpen ? "0 12px 30px -10px rgba(27,67,50,0.08)" : "0 2px 10px -5px rgba(0,0,0,0.02)"
                }}
                className="rounded-[1.5rem] border overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between text-left p-6 md:p-7 group outline-none"
                >
                  <div className="flex flex-col gap-2 pr-4">
                    {/* Category Tag */}
                    <span className={`text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-md w-fit transition-colors ${
                      isOpen ? "bg-gold/15 text-gold" : "bg-forest/5 text-forest/50"
                    }`}>
                      {categories[i] || "Info"}
                    </span>
                    {/* Question */}
                    <span className={`font-playfair text-lg md:text-xl font-bold transition-colors ${
                      isOpen ? "text-forest" : "text-charcoal/80 group-hover:text-forest"
                    }`}>
                      {item.q}
                    </span>
                  </div>
                  
                  {/* Animated Icon */}
                  <motion.div 
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen 
                        ? "bg-gold border-gold text-forest" 
                        : "bg-cream border-forest/10 text-forest/60 group-hover:border-gold group-hover:text-gold"
                    }`}
                  >
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-7 pb-7 pt-1">
                        <div className="w-full h-px bg-forest/5 mb-5" />
                        <p className="text-base text-charcoal/70 leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Still have questions CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 relative rounded-[2rem] p-1 bg-gradient-to-br from-gold/40 via-forest/20 to-transparent"
        >
          <div className="bg-forest rounded-[1.8rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 text-center md:text-left">
              <h3 className="font-playfair text-2xl md:text-3xl font-bold text-cream mb-3">Still have questions?</h3>
              <p className="text-cream/70 text-sm md:text-base max-w-md">
                Can't find the answer you're looking for? Our team is here to help you directly.
              </p>
            </div>
            
            <a 
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#20bd5a] hover:scale-105 transition-all shadow-xl shadow-black/20"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}