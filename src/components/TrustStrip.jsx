import { FlaskConical, ShieldCheck, Leaf, BadgeCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

const icons = {
  lab: FlaskConical,
  fssai: BadgeCheck,
  leaf: Leaf,
  shield: ShieldCheck,
};

/* ------------------------------------------------------------------
   FSSAI badge: set to false while the registration number is a demo
   number. The badge is also hidden automatically if SITE.fssai is
   empty or still has blanks like "____".
------------------------------------------------------------------- */
const SHOW_FSSAI_BADGE = true;

export default function TrustStrip() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  const fssaiReady = SHOW_FSSAI_BADGE && SITE?.fssai && !/_{2,}/.test(SITE.fssai);

  const items = [
    { icon: "lab", label: t?.trust?.lab || "Lab Tested Batch" },
    ...(fssaiReady ? [{ icon: "fssai", label: t?.trust?.fssai || "FSSAI Registered" }] : []),
    { icon: "leaf", label: t?.trust?.source || "Kandhamal Sourced" },
    { icon: "shield", label: t?.trust?.shield || "Single Ingredient" },
  ];

  // Full class names so Tailwind keeps them
  const columns = items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3";

  return (
    <section className="bg-forest text-cream py-8">
      <ul className={`max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-2 ${columns} gap-6`}>
        {items.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <motion.li
              key={item.icon}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduceMotion ? 0 : i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-gold" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium">{item.label}</p>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
