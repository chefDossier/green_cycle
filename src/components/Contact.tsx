"use client";

import { useState } from "react";
import { Mail, Globe, Send, ArrowUp } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6"; // Remplacement de Lucide-Linkedin par React-Icons

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    purpose: "Partner With Us",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique d'envoi (ex: liaison avec une API de messagerie)
    console.log("Form submitted:", formData);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative bg-background pt-24 border-t border-brand-green/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Grille Principale : Formulaire + Infos */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12 pb-20 border-b border-brand-green/5 items-start">
          
          {/* Bloc de gauche : Informations de contact (Col 5) */}
          <div className="lg:col-span-5">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block mb-3">
              Get In Touch
            </span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              Let's Build a Greener Future Together
            </h2>
            <div className="mt-4 h-[2px] w-20 bg-brand-green" />
            
            <p className="mt-6 font-sans text-sm sm:text-base text-brand-dark/70 leading-relaxed">
              Whether you are looking for waste management services, sustainability solutions, investment opportunities, or strategic partnerships, we would love to hear from you.
            </p>

            {/* Fiches de contact géométriques */}
            <div className="mt-10 space-y-4">
              <div className="group flex items-center gap-4 border border-brand-green/5 bg-brand-bgLight p-4 transition-colors duration-300 hover:border-brand-green/20">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-green/10 bg-background">
                  <Mail className="h-4 w-4 icon-soft-propagate" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[10px] font-bold text-brand-dark/40 uppercase tracking-wider">Email Address</span>
                  <a href="mailto:info@greencyclecameroon.com" className="font-sans text-sm font-bold text-brand-dark hover:text-brand-green transition-colors">
                    info@greencyclecameroon.com
                  </a>
                </div>
              </div>

              <div className="group flex items-center gap-4 border border-brand-green/5 bg-brand-bgLight p-4 transition-colors duration-300 hover:border-brand-green/20">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-green/10 bg-background">
                  <Globe className="h-4 w-4 icon-soft-propagate" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[10px] font-bold text-brand-dark/40 uppercase tracking-wider">Official Website</span>
                  <a href="https://www.greencyclecameroon.com" target="_blank" rel="noopener noreferrer" className="font-sans text-sm font-bold text-brand-dark hover:text-brand-green transition-colors">
                    www.greencyclecameroon.com
                  </a>
                </div>
              </div>

              <div className="group flex items-center gap-4 border border-brand-green/5 bg-brand-bgLight p-4 transition-colors duration-300 hover:border-brand-green/20">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-green/10 bg-background">
                  <FaLinkedinIn className="h-4 w-4 icon-soft-propagate" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[10px] font-bold text-brand-dark/40 uppercase tracking-wider">Corporate Network</span>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="font-sans text-sm font-bold text-brand-dark hover:text-brand-green transition-colors">
                    GreenCycle Cameroon Ltd
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bloc de droite : Formulaire Épuré (Col 7) */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="relative border border-brand-green/10 bg-brand-bgLight p-8 sm:p-10 space-y-6">
              {/* Équerres or d'angle signature */}
              <div className="absolute bottom-0 right-0 w-12 h-[1px] bg-brand-gold" />
              <div className="absolute bottom-0 right-0 w-[1px] h-12 bg-brand-gold" />

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-sans text-xs font-bold text-brand-dark/60 uppercase tracking-wider">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="border border-brand-green/10 bg-background px-4 py-3 font-sans text-sm text-brand-dark focus:border-brand-green focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-sans text-xs font-bold text-brand-dark/60 uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="border border-brand-green/10 bg-background px-4 py-3 font-sans text-sm text-brand-dark focus:border-brand-green focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="purpose" className="font-sans text-xs font-bold text-brand-dark/60 uppercase tracking-wider">Engagement Type</label>
                <select 
                  id="purpose"
                  value={formData.purpose}
                  onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                  className="border border-brand-green/10 bg-background px-4 py-3 font-sans text-sm text-brand-dark focus:border-brand-green focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="Partner With Us">Partner With Us</option>
                  <option value="Invest With Us">Invest With Us</option>
                  <option value="Request a Service">Request a Service</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-sans text-xs font-bold text-brand-dark/60 uppercase tracking-wider">Your Message</label>
                <textarea 
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="border border-brand-green/10 bg-background px-4 py-3 font-sans text-sm text-brand-dark focus:border-brand-green focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 bg-brand-green py-4 font-sans text-sm font-semibold text-background transition-colors duration-300 hover:bg-brand-dark"
              >
                Send Strategic Message
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Pied de page institutionnel inférieur */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center sm:items-start">
            <span className="font-sans text-sm font-bold text-brand-dark tracking-wide">
              GREENCYCLE CAMEROON LTD
            </span>
            <span className="font-sans text-[11px] text-brand-dark/50 mt-1">
              © 2026. All Rights Reserved. Transforming Waste Into Opportunity.
            </span>
          </div>

          {/* Bouton de retour en haut épuré */}
          <button 
            onClick={scrollToTop}
            className="group flex h-10 w-10 items-center justify-center border border-brand-green/10 bg-brand-bgLight transition-all duration-300 hover:border-brand-green hover:bg-brand-green/5"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4 text-brand-dark group-hover:text-brand-green transition-colors" />
          </button>
        </div>

      </div>
    </footer>
  );
}