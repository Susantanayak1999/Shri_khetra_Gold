import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  MessageSquare,
  Sparkles,
  ExternalLink
} from "lucide-react";
import { SITE } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

// Custom Brand Icons
const Instagram = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Youtube = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const Facebook = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Contact() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    inquiryType: "retail",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    const categoryText = {
      retail: "Retail Order (Home Kitchen)",
      bulk: "Bulk Inquiry",
      other: "General Question"
    }[formData.inquiryType] || formData.inquiryType;

    const messageText = `*SHRIKHETRA GOLD MASALA - INQUIRY*\n\n` +
      `👤 *Name:* ${formData.name.trim()}\n` +
      `📞 *Phone:* ${formData.phone.trim()}\n` +
      `📍 *City:* ${formData.city.trim() || 'Not specified'}\n` +
      `📦 *Inquiry Type:* ${categoryText}\n` +
      `📝 *Message:*\n${formData.message.trim() || 'I would like to order Kandhamal Haldi.'}\n\n` +
      `_Sent from website_`;

    const encoded = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encoded}`;

    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
  };

  // Continuous bobbing animation for icons
  const floatAnimation = {
    y: [0, -4, 0],
    transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
  };

  return (
    <div className="min-h-screen bg-[#070b09] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Atmospheric Glow Backgrounds */}
      <div className="absolute top-12 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-16 left-10 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Direct Contact Desk</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight mb-4 leading-tight">
            Get in Touch with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500">
              Shrikhetra Gold
            </span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Have questions about our small-batch Kandhamal Haldi or want to place an order? Fill out the form or reach us directly on WhatsApp.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Hub */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Quick Stats Pill */}
            <div className="p-6 rounded-2xl bg-[#0d1611] border border-amber-500/20 shadow-xl space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs uppercase tracking-wider text-emerald-400 font-bold font-mono">
                    WhatsApp Available
                  </span>
                </div>
                <span className="text-[11px] font-mono text-gray-400 bg-black/40 px-2.5 py-1 rounded-md border border-white/5">
                  FSSAI Registered
                </span>
              </div>

              {/* Phone / WhatsApp hotline */}
              <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4">
                <motion.div 
                  animate={floatAnimation}
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 cursor-pointer"
                >
                  <Phone className="w-5 h-5" />
                </motion.div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-1">
                      WhatsApp & Phone
                    </h3>
                  </div>
                  <a
                    href={`https://wa.me/${SITE.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-bold text-white hover:text-amber-400 transition-colors block font-mono"
                  >
                    +91 93486 78951
                  </a>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Instant response for orders
                  </p>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4 pt-4 border-t border-white/5">
                <motion.div 
                  animate={floatAnimation}
                  whileHover={{ rotate: -15, scale: 1.1 }}
                  className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-400 cursor-pointer"
                >
                  <Mail className="w-5 h-5" />
                </motion.div>
                <div>
                  <h3 className="text-xs uppercase tracking-wider text-emerald-400 font-semibold mb-1">
                    Official Email
                  </h3>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-sm font-semibold text-white hover:text-emerald-300 transition-colors block break-all font-mono"
                  >
                    {SITE.email}
                  </a>
                  <p className="text-xs text-gray-400 mt-0.5">For formal inquiries</p>
                </div>
              </motion.div>

              {/* Physical Location */}
              <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4 pt-4 border-t border-white/5">
                <motion.div 
                  animate={floatAnimation}
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 cursor-pointer"
                >
                  <MapPin className="w-5 h-5" />
                </motion.div>
                <div>
                  <h3 className="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-1">
                    Business Address
                  </h3>
                  <p className="text-sm text-gray-300 leading-snug">
                    {SITE.address}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    Business: {SITE.gstName}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Social Channels */}
            <div className="p-6 rounded-2xl bg-[#0d1611] border border-amber-500/20 shadow-xl space-y-4">
              <h3 className="text-xs uppercase tracking-wider text-amber-400 font-bold flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Follow Our Journey
              </h3>

              {/* Instagram Link */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 hover:border-amber-400 hover:bg-amber-950/40 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <motion.div 
                    animate={floatAnimation}
                    className="w-10 h-10 rounded-lg bg-gradient-to-tr from-amber-600 via-orange-500 to-yellow-500 flex items-center justify-center text-black font-bold shadow-md"
                  >
                    <Instagram className="w-5 h-5 text-black" />
                  </motion.div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white group-hover:text-amber-300 transition-colors">
                        @shrikhetragoldmasala
                      </p>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Daily harvests & cooking traditions
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-amber-400 transition-colors" />
              </motion.a>

              {/* YouTube Link */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={SITE.youtube}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-red-950/30 border border-red-500/30 hover:border-red-400 hover:bg-red-950/50 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <motion.div 
                    animate={floatAnimation}
                    className="w-10 h-10 rounded-lg bg-red-600 flex items-center justify-center text-white shadow-md shadow-red-600/30"
                  >
                    <Youtube className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white group-hover:text-red-300 transition-colors">
                        @LuckySinghjourney
                      </p>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Watch our harvest & milling process
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-red-400 transition-colors" />
              </motion.a>

              {/* Facebook Link */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={SITE.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-blue-950/30 border border-blue-500/30 hover:border-blue-400 hover:bg-blue-950/50 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <motion.div 
                    animate={floatAnimation}
                    className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/30"
                  >
                    <Facebook className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                        Shrikhetra Gold Masala
                      </p>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Connect with us on Facebook
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-400 transition-colors" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#121c16] via-[#0d1611] to-[#070b09] border border-amber-500/30 shadow-2xl relative">
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <MessageSquare className="w-4 h-4 text-amber-400" />
                  <span className="text-xs uppercase tracking-wider text-amber-400 font-bold font-mono">
                    Order Request
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                  Send a Direct Message
                </h2>
                <p className="text-xs sm:text-sm text-gray-400">
                  Fill your details below to generate an instant WhatsApp message.
                </p>
              </div>

              {submitted && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-3 text-emerald-300 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Inquiry prepared! WhatsApp is opening with your details.</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Lucky Singh"
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 text-sm transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* City */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Delivery City
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Bhubaneswar"
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 text-sm transition-all"
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0a100d] border border-white/10 text-white focus:outline-none focus:border-amber-400 text-sm transition-all cursor-pointer"
                    >
                      <option value="retail">Retail Order (Home Kitchen)</option>
                      <option value="bulk">Bulk Inquiry</option>
                      <option value="other">General Question</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Your Requirement / Product List
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="e.g. I want to order 2x Kandhamal Haldi (200g)..."
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 text-sm transition-all resize-none"
                  />
                </div>

                {/* Submit CTA */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-sm tracking-wide shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Order via WhatsApp</span>
                </motion.button>

                <p className="text-[11px] text-gray-400 text-center flex items-center justify-center gap-1.5 mt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Orders are confirmed on WhatsApp. We do not process payments on this site.
                </p>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}