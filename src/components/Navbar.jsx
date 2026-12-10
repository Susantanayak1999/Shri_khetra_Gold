import { Link, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, ChevronDown, Check } from "lucide-react";
import { SITE } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { pathname } = useLocation();
  const { lang, setLang, t } = useLanguage();
  
  const langRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.products, path: "/products" },
    { name: t.nav.story, path: "/story" },
    { name: t.nav.quality, path: "/quality" },
    { name: t.nav.faq, path: "/faq" },
    { name: t.nav.contact, path: "/contact" },
  ];

  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिंदी" },
    { code: "or", label: "ଓଡ଼ିଆ" },
  ];

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled
          ? "top-3 md:top-4 px-4 sm:px-6"
          : "top-0 px-4 sm:px-8 md:px-12"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "bg-forest/90 backdrop-blur-md shadow-2xl rounded-full px-5 md:px-7 py-2.5 md:py-3 border border-gold/25"
            : "bg-transparent py-5 md:py-7 border-b border-forest/10"
        }`}
      >
        {/* Brand Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full"
          aria-label={SITE.brand}
        >
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
              scrolled ? "border-gold bg-forest/50" : "border-gold bg-cream/80"
            }`}
          >
            <svg 
              viewBox="0 0 24 24" 
              className="w-5 h-5 text-gold" 
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
            </svg>
          </motion.div>
          
          <div className="flex flex-col">
            <span
              className={`font-playfair text-lg md:text-xl font-bold tracking-tight leading-tight transition-colors ${
                scrolled ? "text-cream" : "text-forest"
              }`}
            >
              {SITE.brand}
            </span>
            <span
              className={`text-[10px] md:text-xs tracking-[0.2em] uppercase font-medium transition-colors ${
                scrolled ? "text-gold" : "text-forest/70"
              }`}
            >
              {SITE.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium px-3.5 py-1.5 rounded-full transition-all duration-300 relative ${
                  isActive
                    ? scrolled
                      ? "text-gold bg-white/10 font-semibold"
                      : "text-forest font-semibold bg-forest/10"
                    : scrolled
                      ? "text-cream/80 hover:text-gold hover:bg-white/5"
                      : "text-charcoal/80 hover:text-forest hover:bg-forest/5"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          {/* Custom Language Switcher */}
          <div
            ref={langRef}
            className={`relative flex items-center gap-2 ml-3 pl-4 border-l transition-colors ${
              scrolled ? "border-gold/30" : "border-forest/20"
            }`}
          >
            <Globe size={15} className="text-gold shrink-0" aria-hidden="true" />
            
            <button
              onClick={() => setLangOpen(!langOpen)}
              className={`flex items-center gap-1.5 bg-transparent text-sm font-medium outline-none cursor-pointer transition-colors ${
                scrolled ? "text-cream hover:text-gold" : "text-forest hover:text-forest/80"
              }`}
            >
              {languages.find((l) => l.code === lang)?.label || "English"}
              <ChevronDown size={14} className={`transition-transform duration-300 ${langOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Custom Dropdown Menu */}
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className={`absolute top-full right-0 mt-3 w-32 rounded-xl shadow-xl overflow-hidden border ${
                    scrolled 
                      ? "bg-forest border-gold/30" 
                      : "bg-white border-forest/10"
                  }`}
                >
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors flex items-center justify-between ${
                        lang === l.code 
                          ? scrolled ? "bg-gold/15 text-gold" : "bg-forest/5 text-forest" 
                          : scrolled ? "text-cream/80 hover:bg-white/5 hover:text-cream" : "text-charcoal/80 hover:bg-forest/5 hover:text-forest"
                      }`}
                    >
                      {l.label}
                      {lang === l.code && <Check size={14} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
            scrolled ? "text-cream hover:bg-white/10" : "text-forest hover:bg-forest/10"
          }`}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl shadow-2xl backdrop-blur-xl overflow-hidden border ${
              scrolled
                ? "bg-forest/95 border-gold/30 text-cream"
                : "bg-cream/95 border-forest/15 text-charcoal shadow-forest/10"
            }`}
          >
            <nav className="flex flex-col p-4 space-y-1" aria-label="Mobile Navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? scrolled
                          ? "bg-gold/20 text-gold font-semibold"
                          : "bg-forest/10 text-forest font-semibold"
                        : scrolled
                          ? "text-cream/80 hover:bg-white/5 hover:text-cream"
                          : "text-charcoal/80 hover:bg-forest/5 hover:text-forest"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              {/* Mobile Language Switcher */}
              <div
                className={`pt-3 mt-2 border-t flex flex-col gap-2 px-4 ${
                  scrolled ? "border-gold/20" : "border-forest/10"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Globe size={18} className="text-gold" aria-hidden="true" />
                  <span className={`text-xs font-semibold uppercase tracking-wider ${
                    scrolled ? "text-cream/70" : "text-forest/70"
                  }`}>
                    Language
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setOpen(false);
                      }}
                      className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                        lang === l.code
                          ? scrolled ? "bg-gold text-forest" : "bg-forest text-cream"
                          : scrolled ? "bg-white/5 text-cream/70 hover:bg-white/10" : "bg-forest/5 text-forest/70 hover:bg-forest/10"
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}