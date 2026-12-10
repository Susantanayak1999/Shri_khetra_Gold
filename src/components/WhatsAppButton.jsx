import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SITE } from "../data/siteData";

export default function WhatsAppButton() {
  const link = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    "Hello Shrikhetra Gold Masala! I would like to order Kandhamal Haldi."
  )}`;

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring" }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl flex items-center gap-2 hover:bg-[#20bd5a] transition-colors"
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="hidden md:inline font-bold pr-1">Order Now</span>
    </motion.a>
  );
}