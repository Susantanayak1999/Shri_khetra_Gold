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
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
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

  // Updated order: Home → Story → Products → Quality → FAQ → Contact
  const navItems = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.story, path: "/story" },
    { name: t.nav.products, path: "/products" },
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
        scrolled ? "top-3 px-4 sm:px-6" : "top-0 px-5 sm:px-10 lg:px-14"
      }`}
    >
      <div
        className={`container-max flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "bg-forest/95 backdrop-blur-md shadow-xl rounded-full px-5 md:px-7 py-2.5 border border-gold/25"
            : "bg-transparent py-3.5 md:py-4 border border-transparent"
        }`}
      >
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full"
          aria-label={SITE.brand}
        >
          <motion.div
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-11 h-11 md:w-12 md:h-12 rounded-full overflow-hidden shrink-0 shadow-sm"
          >
            <img
              src="/images/brand_logo.webp"
              alt={SITE.brand}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="flex flex-col">
            <span
              style={{ fontFamily: "var(--font-playfair)" }}
              className={`text-lg md:text-xl font-bold tracking-[0.04em] leading-tight transition-colors ${
                scrolled ? "text-cream" : "text-forest"
              }`}
            >
              {SITE.brand}
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className={`hidden sm:inline-block h-px w-4 ${
                  scrolled ? "bg-gold/60" : "bg-forest/40"
                }`}
              />
              <span
                className={`text-[9px] md:text-[10px] tracking-[0.22em] uppercase font-medium transition-colors ${
                  scrolled ? "text-gold" : "text-forest/75"
                }`}
              >
                {SITE.tagline}
              </span>
              <span
                className={`hidden sm:inline-block h-px w-4 ${
                  scrolled ? "bg-gold/60" : "bg-forest/40"
                }`}
              />
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-7"
          aria-label="Main Navigation"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-[13.5px] tracking-wide py-1 transition-all duration-200 border-b-2 ${
                  isActive
                    ? scrolled
                      ? "text-gold border-gold font-semibold"
                      : "text-forest border-forest font-semibold"
                    : scrolled
                      ? "text-cream/85 border-transparent hover:text-gold"
                      : "text-charcoal/85 border-transparent hover:text-forest"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Right: Language Switcher + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div ref={langRef} className="relative hidden lg:flex items-center">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className={`flex items-center gap-1.5 text-[13px] font-medium px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? "text-cream hover:bg-white/10"
                  : "text-forest hover:bg-forest/5"
              }`}
              aria-label="Select language"
            >
              <Globe
                size={15}
                className={scrolled ? "text-gold" : "text-forest"}
                aria-hidden="true"
              />
              <span>{languages.find((l) => l.code === lang)?.label || "English"}</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-300 ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className={`absolute top-full right-0 mt-2.5 w-32 rounded-xl shadow-xl overflow-hidden border ${
                    scrolled
                      ? "bg-forest border-gold/30"
                      : "bg-cream border-forest/15"
                  }`}
                >
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs font-medium transition-colors flex items-center justify-between ${
                        lang === l.code
                          ? scrolled
                            ? "bg-white/10 text-gold"
                            : "bg-forest/10 text-forest"
                          : scrolled
                            ? "text-cream/85 hover:bg-white/5"
                            : "text-charcoal/85 hover:bg-forest/5"
                      }`}
                    >
                      {l.label}
                      {lang === l.code && <Check size={13} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden p-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              scrolled
                ? "text-cream hover:bg-white/10"
                : "text-forest hover:bg-forest/10"
            }`}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`lg:hidden container-max mt-2 rounded-2xl shadow-2xl backdrop-blur-xl overflow-hidden border ${
              scrolled
                ? "bg-forest/95 border-gold/25 text-cream"
                : "bg-cream/95 border-forest/15 text-charcoal"
            }`}
          >
            <nav
              className="flex flex-col p-4 space-y-1"
              aria-label="Mobile Navigation"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? scrolled
                          ? "bg-white/10 text-gold font-semibold"
                          : "bg-forest/10 text-forest font-semibold"
                        : scrolled
                          ? "text-cream/85 hover:bg-white/5"
                          : "text-charcoal/85 hover:bg-forest/5"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              {/* Mobile Language Switcher */}
              <div
                className={`pt-3 mt-2 border-t flex flex-col gap-2 px-4 ${
                  scrolled ? "border-white/15" : "border-forest/10"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Globe
                    size={16}
                    className={scrolled ? "text-gold" : "text-forest"}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      scrolled ? "text-cream/75" : "text-forest/75"
                    }`}
                  >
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
                          ? scrolled
                            ? "bg-gold text-forest"
                            : "bg-forest text-cream"
                          : scrolled
                            ? "bg-white/5 text-cream/80 hover:bg-white/10"
                            : "bg-forest/5 text-forest/80 hover:bg-forest/10"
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