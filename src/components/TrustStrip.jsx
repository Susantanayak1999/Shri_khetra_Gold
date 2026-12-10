import { FlaskConical, ShieldCheck, Leaf, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

const icons = {
  lab: FlaskConical,
  fssai: BadgeCheck,
  leaf: Leaf,
  shield: ShieldCheck,
};

export default function TrustStrip() {
  const { t } = useLanguage();

  const items = [
    { icon: "lab", label: t.trust.lab },
    { icon: "fssai", label: t.trust.fssai },
    { icon: "leaf", label: t.trust.source },
    { icon: "shield", label: t.trust.shield },
  ];

  return (
    <section className="bg-forest text-cream py-8">
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-gold" />
              </div>
              <p className="text-sm font-medium">{item.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}