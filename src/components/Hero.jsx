import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, FlaskConical, Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const frameContainerRef = useRef(null);
  const badgeRef = useRef(null);
  const glowTopRef = useRef(null);
  const glowBottomRef = useRef(null);
  const textRef = useRef(null);

  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop & Tablet scroll animations
      mm.add("(min-width: 768px)", () => {
        gsap.to(frameContainerRef.current, {
          y: -60,
          rotateX: 8,
          scale: 0.96,
          ease: "power1.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        gsap.to(badgeRef.current, {
          y: -100,
          x: -15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
        });

        gsap.to(glowTopRef.current, {
          y: 90,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 2,
          },
        });

        gsap.to(glowBottomRef.current, {
          y: -90,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 2,
          },
        });

        // Interactive 3D Cursor Tilt
        const isTouch = window.matchMedia("(hover: none)").matches;
        if (!isTouch && frameContainerRef.current) {
          const card = frameContainerRef.current;
          
          const handleMouseMove = (e) => {
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const rx = ((e.clientY - cy) / rect.height) * -8;
            const ry = ((e.clientX - cx) / rect.width) * 8;

            gsap.to(card, {
              rotateX: rx,
              rotateY: ry,
              transformPerspective: 1200,
              duration: 0.5,
              ease: "power2.out",
            });
          };

          const handleMouseLeave = () => {
            gsap.to(card, {
              rotateX: 0,
              rotateY: 0,
              duration: 0.8,
              ease: "power3.out",
            });
          };

          card.addEventListener("mousemove", handleMouseMove);
          card.addEventListener("mouseleave", handleMouseLeave);

          return () => {
            card.removeEventListener("mousemove", handleMouseMove);
            card.removeEventListener("mouseleave", handleMouseLeave);
          };
        }
      });

      // Mobile smooth scroll behavior
      mm.add("(max-width: 767px)", () => {
        gsap.to(frameContainerRef.current, {
          y: -30,
          scale: 0.98,
          ease: "power1.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    }, sectionRef);

    return () => {
      clearTimeout(timeout);
      ctx.revert();
    };
  }, []);

  const imageSrc = imageError
    ? "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=85"
    : "/images/Haldi_Image.png";

  return (
    <section ref={sectionRef} className="relative bg-cream overflow-hidden border-b border-forest/10 pt-10 sm:pt-14 pb-16 md:pb-24">
      {/* Decorative ambient background glows */}
      <div
        ref={glowTopRef}
        aria-hidden="true"
        className="absolute -top-32 -right-32 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none"
      />
      <div
        ref={glowBottomRef}
        aria-hidden="true"
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-forest/10 rounded-full blur-3xl pointer-events-none"
      />
      <div 
        aria-hidden="true" 
        className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 grid md:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
        
        {/* Left Editorial Text Column */}
        <motion.div
          ref={textRef}
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7 text-center md:text-left space-y-5"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/5 border border-forest/15">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
            </span>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-forest">
              {t?.hero?.top || "Single Origin • 1,100m Odisha Highlands • Direct Harvest"}
            </span>
          </div>

          <h1 className="heading-xl text-forest leading-[1.12]">
            {t?.hero?.title1 || "Pure Heritage Terroir"}<br />
            <span className="text-gold-dark italic font-normal">
              {t?.hero?.title2 || "Kandhamal High-Curcumin Haldi"}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-charcoal/75 max-w-lg mx-auto md:mx-0 leading-relaxed font-light">
            {t?.hero?.desc || "Cold stone-pulverized below 32°C from high-altitude tribal agroforests. 5.8% active natural curcumin with zero adulteration or synthetic dyes."}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3.5">
            <a
              href={`https://wa.me/${SITE?.whatsapp || "919876543210"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-forest text-cream font-semibold text-sm tracking-wide shadow-lg shadow-forest/20 hover:bg-forest-light hover:scale-[1.02] transition-all duration-300"
            >
              <MessageCircle size={18} className="text-gold" /> 
              <span>{t?.hero?.btnOrder || "Order Via WhatsApp"}</span>
            </a>
            
            <Link 
              to="/products#master-certificate" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold/15 text-forest border border-gold/40 hover:bg-gold/25 font-semibold text-sm transition-all duration-300"
            >
              <FlaskConical size={18} className="text-gold-dark" /> 
              <span>{t?.hero?.btnLab || "Inspect Lab Dossier"}</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-forest/10 flex flex-wrap items-center justify-center md:justify-start gap-5 text-xs text-charcoal/65">
            <span className="flex items-center gap-2 font-medium">
              <span className="w-2 h-2 rounded-full bg-gold shrink-0" />
              <span>{t?.hero?.batch || "Batch #OD-2026-K01"}</span>
            </span>
            <span className="hidden sm:inline w-px h-3.5 bg-forest/20" />
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldCheck size={14} className="text-emerald-700" />
              <span>{t?.hero?.lab || "NABL / ISO 17025 Certified"}</span>
            </span>
          </div>
        </motion.div>

        {/* Right Animated Bordered Frame */}
        <div className="md:col-span-5 relative mt-4 md:mt-0">
          <div className="relative mx-auto max-w-sm sm:max-w-md">
            
            {/* Ambient Aura */}
            <div 
              aria-hidden="true" 
              className="absolute -inset-3 bg-gradient-to-tr from-gold/25 via-forest/10 to-gold/20 rounded-[2.8rem] blur-xl opacity-70 pointer-events-none" 
            />

            <div 
              ref={frameContainerRef} 
              className="will-change-transform perspective-1000 relative"
            >
              {/* Load Animation */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 35, rotateX: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Outer Gold Bordered Frame */}
                <div className="relative rounded-[2.5rem] p-3.5 sm:p-5 bg-gradient-to-b from-amber-200/60 via-white to-amber-100/60 border-2 border-gold/60 shadow-2xl backdrop-blur-md">
                  
                  {/* Inner Frame */}
                  <div className="relative rounded-[2rem] border border-gold/40 bg-white shadow-inner overflow-hidden">
                    
                    {/* 4 Ornate Gold Corner Accents */}
                    <span aria-hidden="true" className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-gold rounded-tl-sm pointer-events-none z-20" />
                    <span aria-hidden="true" className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-gold rounded-tr-sm pointer-events-none z-20" />
                    <span aria-hidden="true" className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-gold rounded-bl-sm pointer-events-none z-20" />
                    <span aria-hidden="true" className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-gold rounded-br-sm pointer-events-none z-20" />

                    {/* Frame Top Header */}
                    <div className="flex items-center justify-between py-2.5 px-4 bg-forest text-cream border-b border-gold/30 relative z-10">
                      <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-gold font-semibold flex items-center gap-1.5">
                        <Sparkles size={12} />
                        SOVEREIGN ESTATE LOT
                      </span>
                      <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/80 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-semibold">
                        HPLC VERIFIED
                      </span>
                    </div>

                    {/* Full Product Image Stage (Uncropped) */}
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      className="relative w-full aspect-square flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-stone-50/50 via-white to-amber-50/30 group"
                    >
                      <div 
                        aria-hidden="true" 
                        className="absolute inset-0 bg-radial from-gold/15 via-transparent to-transparent opacity-60 pointer-events-none" 
                      />

                      <img
                        src={imageSrc}
                        alt="Kandhamal High-Curcumin Haldi Pouch"
                        onError={() => setImageError(true)}
                        className="max-h-full max-w-full object-contain filter drop-shadow-[0_15px_25px_rgba(22,51,35,0.15)] transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    </motion.div>

                    {/* Frame Bottom Strip */}
                    <div className="py-2.5 px-4 bg-cream-soft border-t border-forest/10 flex items-center justify-between relative z-10 text-charcoal">
                      <div>
                        <span className="text-[9px] sm:text-[10px] font-mono text-forest/70 uppercase tracking-widest block font-medium">
                          Terroir Harvest
                        </span>
                        <p className="font-serif text-xs sm:text-sm font-bold text-forest truncate">
                          Kandhamal Golden Rhizome
                        </p>
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-mono text-forest font-semibold bg-white px-2.5 py-1 rounded-full border border-forest/15 shadow-2xs">
                        1,100m Elev.
                      </span>
                    </div>

                  </div>
                </div>

                {/* Floating Lab Certificate Badge */}
                <motion.div
                  ref={badgeRef}
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="absolute -bottom-4 -left-3 sm:-bottom-5 sm:-left-5 bg-gold text-forest-dark px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl shadow-[0_12px_28px_rgba(212,175,55,0.45)] z-20 border-2 border-yellow-200 backdrop-blur-md"
                >
                  <p className="text-xs sm:text-sm font-bold flex items-center gap-1.5 leading-tight">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest-dark opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-forest-dark"></span>
                    </span>
                    {t?.hero?.tested || "100% Purity Certified"}
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-semibold text-forest-dark/80 mt-0.5 flex items-center gap-1">
                    <CheckCircle2 size={12} className="text-forest-dark" />
                    <span>{t?.hero?.pass || "5.8% Curcumin • Lead Zero"}</span>
                  </p>
                </motion.div>

                {/* Top Corner Pill */}
                <div className="hidden sm:flex absolute -top-4 -right-4 bg-forest-dark/95 border border-gold/40 text-cream rounded-xl px-3 py-1.5 shadow-xl items-center gap-1.5 z-20 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-gold" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gold font-bold">Cold-Stone &lt; 32°C</span>
                </div>

              </motion.div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
