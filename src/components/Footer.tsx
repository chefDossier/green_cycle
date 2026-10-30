"use client";

import { Mail, Globe, MapPin, PhoneCall, ArrowUp, ArrowRight } from "lucide-react";
import { FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-brand-dark text-background pt-24 border-t border-brand-green/20 overflow-hidden">
      
      {/* Ligne géométrique Or en tête de footer pour marquer la rupture de contraste */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-70" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Grille supérieure : Branding, Liens & Newsletter */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 pb-16 border-b border-background/10">
          
          {/* Section 1 : Identité Institutionnelle (Col 4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col">
              <span className="font-sans text-lg font-black tracking-wider text-background">
                GREENCYCLE
              </span>
              <span className="font-sans text-[10px] font-bold text-brand-gold tracking-widest uppercase mt-0.5">
                CAMEROON LTD
              </span>
            </div>
            
            <p className="font-sans text-sm text-background/60 leading-relaxed max-w-sm">
              Pioneering industrial-scale waste management and circular economy solutions across the CEMAC zone. Transforming environmental liability into economic assets.
            </p>

            {/* Réseaux Sociaux - Effet de propagation douce au survol */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex h-9 w-9 items-center justify-center border border-background/10 bg-background/5 transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold/10"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedinIn className="h-4 w-4 text-background/70 transition-colors duration-300 group-hover:text-brand-gold icon-soft-propagate" />
              </a>
              <a 
                href="https://x.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex h-9 w-9 items-center justify-center border border-background/10 bg-background/5 transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold/10"
                aria-label="X Profile"
              >
                <FaXTwitter className="h-4 w-4 text-background/70 transition-colors duration-300 group-hover:text-brand-gold icon-soft-propagate" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex h-9 w-9 items-center justify-center border border-background/10 bg-background/5 transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold/10"
                aria-label="YouTube Channel"
              >
                <FaYoutube className="h-4 w-4 text-background/70 transition-colors duration-300 group-hover:text-brand-gold icon-soft-propagate" />
              </a>
            </div>
          </div>

          {/* Section 2 : Liens de Navigation (Col 4) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-brand-gold">
                Ecosystem
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: "Home", path: "/" },
                  { label: "About Us", path: "/about" },
                  { label: "Our Services", path: "/services" },
                  { label: "Our Impact", path: "/impact" }
                ].map((item) => (
                  <li key={item.label}>
                    <a 
                      href={item.path} 
                      className="font-sans text-xs sm:text-sm text-background/60 hover:text-brand-green transition-colors font-medium"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-brand-gold">
                Corporate
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: "Investors", path: "/investors" },
                ].map((item) => (
                  <li key={item.label}>
                    <a 
                      href={item.path} 
                      className="font-sans text-xs sm:text-sm text-background/60 hover:text-brand-green transition-colors font-medium"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section 3 : Briefing & Note Strategique (Col 4) */}
          <div className="lg:col-span-4 space-y-4 relative p-6 bg-background/[0.02] border border-background/5">
            {/* Équerre signature d'angle en haut à droite */}
            <div className="absolute top-0 right-0 w-8 h-[1px] bg-brand-gold/40" />
            <div className="absolute top-0 right-0 w-[1px] h-8 bg-brand-gold/40" />

            <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-brand-gold">
              Strategic Updates
            </h4>
            <p className="font-sans text-xs text-background/50 leading-relaxed">
              Stay updated with our infrastructure expansions, annual ESG reports, and clean technology milestones in Cameroon.
            </p>
            
            <div className="pt-2">
              <div className="flex border border-background/10 bg-background/5 p-1 transition-all duration-300 focus-within:border-brand-green/50">
                <input 
                  type="email" 
                  placeholder="corporate@email.com" 
                  className="w-full bg-transparent px-3 py-2 font-sans text-xs text-background placeholder-background/30 focus:outline-none"
                />
                <button 
                  className="flex h-8 w-8 shrink-0 items-center justify-center bg-brand-green text-background transition-colors hover:bg-brand-gold"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Grille intermédiaire : Coordonnées Officielles */}
        <div className="py-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-b border-background/10">
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-brand-gold shrink-0" />
            <span className="font-sans text-xs text-background/70 font-medium">Douala, Littoral, Cameroon</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-brand-gold shrink-0" />
            <a href="mailto:info@greencyclecameroon.com" className="font-sans text-xs text-background/70 hover:text-brand-green transition-colors font-medium">
              info@greencyclecameroon.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Globe className="h-4 w-4 text-brand-gold shrink-0" />
            <a href="https://www.greencyclecameroon.com" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-background/70 hover:text-brand-green transition-colors font-medium">
              www.greencyclecameroon.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <PhoneCall className="h-4 w-4 text-brand-gold shrink-0" />
            <span className="font-sans text-xs text-background/70 font-medium">+237 6 98 52 31 80</span>
          </div>
        </div>

        {/* Pied de page inférieur */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-sans text-[11px] text-background/40 tracking-wide text-center sm:text-left">
            © {currentYear} GREENCYCLE CAMEROON LTD. All Rights Reserved. Engineered for structural environmental transition.
          </span>

          <button 
            onClick={scrollToTop}
            className="group flex h-10 w-10 items-center justify-center border border-background/10 bg-background/5 transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold/10"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4 text-background/50 group-hover:text-brand-gold transition-colors" />
          </button>
        </div>

      </div>
    </footer>
  );
}