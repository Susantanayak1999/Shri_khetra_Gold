import { motion } from "framer-motion";
import { MessageCircle, Bell, Package } from "lucide-react";
import { SITE } from "../data/siteData";

export default function ProductCard({ product }) {
  const isLive = product.status === "live";

  // WhatsApp message now includes pack size and price, e.g.
  // "Kandhamal Haldi (Turmeric Powder · 200g), ₹140 / 200g"
  const orderMessage = `Namaste Shrikhetra Gold Masala! I would like to order ${product.name} (${product.subtitle}), ${product.price}.`;

  return (
    <motion.div
      whileHover={isLive ? { y: -8 } : {}}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-white rounded-3xl overflow-hidden shadow-md border border-charcoal/5 flex flex-col h-full group"
    >
      {/* Product Image */}
      <div className="h-48 relative overflow-hidden bg-cream">
        {product.image ? (
          <img
            src={product.image}
            alt={`${product.name}, ${product.subtitle}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          // Simple placeholder until a real photo is added
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ backgroundColor: `${product.accent}15` }}
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center shadow-sm"
              style={{ backgroundColor: `${product.accent}30`, border: `2px solid ${product.accent}` }}
            >
              {isLive ? (
                <Package size={34} style={{ color: product.accent }} />
              ) : (
                <Bell size={34} style={{ color: product.accent }} />
              )}
            </div>
          </div>
        )}

        {/* Coming Soon Badge */}
        {!isLive && (
          <span className="absolute top-4 right-4 bg-charcoal/90 text-cream text-[10px] font-bold px-3 py-1.5 rounded-full tracking-wider shadow-lg backdrop-blur-md">
            COMING SOON
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs tracking-widest uppercase font-semibold" style={{ color: product.accent }}>
          {product.subtitle}
        </p>
        <h3 className="font-bold text-xl text-forest mt-2">{product.name}</h3>
        <p className="text-sm text-charcoal/70 mt-3 flex-1 leading-relaxed">{product.description}</p>

        {/* Action Area */}
        {isLive ? (
          <div className="mt-6 border-t border-forest/5 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-lg text-forest">{product.price}</span>
                <span className="block text-[10px] text-charcoal/50">MRP, incl. of all taxes</span>
              </div>
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(orderMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-forest text-cream text-xs px-4 py-2.5 rounded-full hover:bg-forest-dark transition shadow-md hover:shadow-lg transform active:scale-95"
              >
                <MessageCircle size={14} /> Order on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-6 border-t border-forest/5 pt-4">
            <p className="text-xs text-charcoal/50 italic flex items-center gap-1">
              Coming soon. We will announce it on WhatsApp.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
