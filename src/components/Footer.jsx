import { Link } from "react-router-dom";
import { MessageCircle, Mail } from "lucide-react";
import { SITE } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const navItems = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.products, path: "/products" },
    { name: t.nav.story, path: "/story" },
    { name: t.nav.quality, path: "/quality" },
    { name: t.nav.faq, path: "/faq" },
    { name: t.nav.contact, path: "/contact" },
  ];

  return (
    <footer className="bg-forest text-cream/85">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <h3 className="font-playfair text-2xl text-cream font-bold">{SITE.brand}</h3>
            <p className="text-gold text-sm tracking-widest mt-1">{SITE.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed max-w-md">
              {t.footer.desc}
            </p>
            <p className="mt-4 text-xs text-cream/60">
              Business Name: <span className="text-cream">{SITE.gstName}</span>
            </p>
            <p className="text-xs text-cream/60">
              Address: <span className="text-cream">{SITE.address}</span>
            </p>
            <p className="text-xs text-cream/60">
              FSSAI: <span className="text-gold">{SITE.fssai}</span>
            </p>
          </div>

          <div>
            <h4 className="text-cream font-semibold mb-3 text-sm tracking-wider uppercase">{t.footer.pages}</h4>
            <ul className="space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-gold transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/privacy" className="hover:text-gold transition-colors">
                  Privacy & Terms
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-cream font-semibold mb-3 text-sm tracking-wider uppercase">{t.footer.connect}</h4>
            <div className="flex gap-3 mb-4">
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-forest transition">
                <MessageCircle size={18} />
              </a>
              
              {/* Instagram SVG */}
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-forest transition">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* Facebook SVG */}
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-forest transition">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a href={`mailto:${SITE.email}`}
                className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-forest transition">
                <Mail size={18} />
              </a>
            </div>
            <p className="text-xs text-cream/60">
              {t.footer.orderInfo}
            </p>
          </div>
        </div>

        <div className="gold-line my-8" />
        <div className="flex flex-col md:flex-row justify-between text-xs text-cream/50 gap-2">
          <p>© {new Date().getFullYear()} {SITE.gstName}. {t.footer.rights}</p>
          <p>{t.footer.made}</p>
        </div>
      </div>
    </footer>
  );
}