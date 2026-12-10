import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "../context/LanguageContext";

export default function ProcessSection() {
  const { t } = useLanguage();

  const processSteps = [
    { step: "01", title: t.process.s1t, text: t.process.s1d },
    { step: "02", title: t.process.s2t, text: t.process.s2d },
    { step: "03", title: t.process.s3t, text: t.process.s3d },
    { step: "04", title: t.process.s4t, text: t.process.s4d },
  ];

  return (
    <section className="section-pad bg-cream">
      <div className="container-max">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="text-xs tracking-[0.25em] text-forest/60 uppercase">{t.process.subtitle}</span>
            <h2 className="heading-lg text-forest mt-3">{t.process.title}</h2>
            <p className="text-charcoal/60 mt-3 max-w-xl mx-auto">{t.process.desc}</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-px bg-gold/40" />
          {processSteps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center bg-white rounded-2xl p-6 shadow-sm border border-charcoal/5"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-forest text-gold font-playfair text-xl font-bold flex items-center justify-center border-4 border-cream relative z-10">
                {s.step}
              </div>
              <h3 className="font-playfair text-lg font-bold text-forest mt-4">{s.title}</h3>
              <p className="text-sm text-charcoal/65 mt-2 leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}