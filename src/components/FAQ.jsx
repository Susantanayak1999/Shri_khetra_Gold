import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus, Minus, MessageCircle, HelpCircle, Sparkles } from "lucide-react";
import { SITE } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

const IMAGE_FAQS = [
  {
    category: "Ordering",
    q: "Where can I place an order?",
    a: "You can message us directly on WhatsApp (using the button below) or send us a DM.",
  },
  {
    category: "Delivery",
    q: "Where do you deliver?",
    a: "Currently, delivery is available across Odisha. We will be starting pan-India delivery soon.",
  },
  {
    category: "Purity & Quality",
    q: "Are there any adulterants or preservatives in the product?",
    a: "No — our spices are 100% pure, with zero artificial colours or preservatives.",
  },
  {
    category: "Payment",
    q: "How can I pay for my order?",
    a: "UPI and Cash on Delivery (available in local areas) are accepted.",
  },
  {
    category: "Bulk Orders",
    q: "Can I place a bulk order?",
    a: "Yes, absolutely — just share your required quantity and location with us on WhatsApp.",
  },
];

const cardEase = [0.22, 1, 0.36, 1];

export default function FAQ({ standalone = true }) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(0);

  const whatsappNumber = SITE?.whatsapp || "";
  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Namaste Shrikhetra Gold Masala! I have a question."
      )}`
    : "/contact";

  return (
    <section
      className={`section-pad bg-cream relative overflow-hidden ${
        standalone ? "min-h-screen pt-32" : ""
      }`}
    >
      {/* Ambient breathing glows */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[110px] pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.1, 1], opacity: [0.35, 0.65, 0.35] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-0 left-0 w-[550px] h-[550px] bg-forest/5 rounded-full blur-[110px] pointer-events-none"
      />

      <div className="container-max max-w-3xl relative z-10">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: cardEase }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-forest/10 text-xs font-bold tracking-[0.2em] text-forest uppercase mb-6 shadow-sm">
            <HelpCircle size={14} className="text-gold" />
            {t?.faqs?.badge || t?.faq?.badge || "Frequently Asked Questions"}
          </span>
          <h2 className="heading-xl text-forest">
            {t?.faqs?.title || "Your Questions, Answered"}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-5 mb-4">
            <motion.span
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: cardEase }}
              className="h-px w-12 bg-gold/50 origin-right"
            />
            <span className="w-2.5 h-2.5 rounded-full bg-gold" />
            <motion.span
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: cardEase }}
              className="h-px w-12 bg-gold/50 origin-left"
            />
          </div>
          <p className="text-charcoal/65 text-base md:text-lg max-w-xl mx-auto">
            {t?.faqs?.desc ||
              "Everything you need to know about ordering, delivery, purity, and payments."}
          </p>
        </motion.div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {IMAGE_FAQS.map((item, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const num = String(i + 1).padStart(2, "0");

            return (
              <motion.div
                key={item.q}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: cardEase }}
                className={`relative rounded-[1.5rem] border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "bg-white border-gold/60 shadow-xl shadow-forest/5"
                    : "bg-white/60 border-forest/10 hover:bg-white hover:border-gold/40 shadow-sm"
                }`}
              >
                {/* Left gold accent bar when open */}
                <div
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-gold transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                />

                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between text-left p-5 sm:p-6 md:p-7 group outline-none focus-visible:ring-2 focus-visible:ring-gold/60 cursor-pointer"
                >
                  <div className="flex items-start gap-4 pr-4">
                    <span
                      className={`hidden sm:flex w-8 h-8 rounded-xl text-xs font-bold items-center justify-center shrink-0 mt-1 transition-colors ${
                        isOpen
                          ? "bg-forest text-gold"
                          : "bg-cream text-forest/60 group-hover:text-forest"
                      }`}
                    >
                      {num}
                    </span>

                    <div className="flex flex-col gap-1.5">
                      <span
                        className={`text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-md w-fit transition-colors ${
                          isOpen
                            ? "bg-gold/15 text-forest"
                            : "bg-forest/5 text-forest/55"
                        }`}
                      >
                        {item.category}
                      </span>
                      <span
                        className={`text-base sm:text-lg md:text-xl font-bold transition-colors ${
                          isOpen
                            ? "text-forest"
                            : "text-charcoal/85 group-hover:text-forest"
                        }`}
                      >
                        {item.q}
                      </span>
                    </div>
                  </div>

                  {/* Animated +/- Icon */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen
                        ? "bg-gold border-gold text-forest shadow-md"
                        : "bg-cream border-forest/10 text-forest/60 group-hover:border-gold group-hover:text-forest"
                    }`}
                  >
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: cardEase }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 md:px-7 pb-6 md:pb-7 pt-1 sm:pl-[4.25rem]">
                        <div className="w-full h-px bg-forest/10 mb-4" />
                        <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed whitespace-pre-line">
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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: cardEase }}
          className="mt-16 relative rounded-[2.2rem] p-1 bg-gradient-to-br from-gold/50 via-forest/20 to-gold/20 shadow-2xl"
        >
          <div className="bg-forest rounded-[2rem] p-8 md:p-11 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.07] pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #d4af37 1px, transparent 0)",
                backgroundSize: "22px 22px",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none"
            />

            <div className="relative z-10 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold font-semibold mb-2">
                <Sparkles size={13} /> Direct Support
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-cream mb-2">
                Still have questions?
              </h3>
              <p className="text-cream/75 text-sm md:text-base max-w-md font-light">
                Ask me directly on WhatsApp. I reply myself. — Lucky, Shrikhetra Gold Masala
              </p>
            </div>

            <motion.a
              href={whatsappLink}
              target={whatsappNumber ? "_blank" : undefined}
              rel={whatsappNumber ? "noopener noreferrer" : undefined}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              className="relative z-10 inline-flex items-center gap-2.5 bg-[#25D366] text-white px-7 py-4 rounded-full font-bold text-sm sm:text-base hover:bg-[#20bd5a] transition-colors shadow-xl shadow-black/25 shrink-0"
            >
              <MessageCircle size={20} />
              <span>Chat on WhatsApp</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
