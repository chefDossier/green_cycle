"use client";

import { useState } from "react";
import { Factory, Building2, ShieldCheck, ArrowUpRight, CheckCircle2, Zap, FastForward, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PartnerWithUsPage() {
  // Gestion de l'état du formulaire pour l'envoi WhatsApp
  const [formData, setFormData] = useState({
    companyName: "",
    profile: "Industrial Waste Supplier",
    message: ""
  });

  const partnerTypes = [
    {
      icon: <Factory className="h-6 w-6 text-brand-green" />,
      title: "Industrial & Municipal Suppliers",
      subtitle: "Secure Waste Stream Offtake",
      desc: "Optimize your corporate footprint by offloading manufacturing scrap, post-industrial polymers, or municipal collection volumes to our certified high-capacity processing lines.",
      benefits: ["Full traceability & compliance certificates", "Reliable, scheduled logistical pick-ups", "Reduced landfill disposal costs"]
    },
    {
      icon: <Building2 className="h-6 w-6 text-brand-gold" />,
      title: "Institutional & NGO Partners",
      subtitle: "Scale Regional Development",
      desc: "Collaborate on structural plastic-interception programs, formalizing local waste-picking sectors, and developing sustainable green infrastructure across Cameroonian municipalities.",
      benefits: ["Direct alignment with UN SDGs 11, 12, 13 & 15", "Audited social and economic impact metrics", "Proven execution capability on the ground"]
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-brand-dark" />,
      title: "B2B Offtakers & Manufacturers",
      subtitle: "High-Purity Circular Raw Materials",
      desc: "Secure long-term supply contracts for our premium-grade rPET flakes, high-density regrinds, and customized technical compounds tailored to your manufacturing specifications.",
      benefits: ["Consistent high-purity industrial lots", "Competitive circular pricing matrix", "Rigorous third-party laboratory quality control"]
    }
  ];

  // Fonction de soumission vers WhatsApp (+237 6 98 52 31 80)
  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const phoneNumber = "237698523180";
    const text = `Bonjour GreenCycle, voici une demande de partenariat :\n\n` +
                 `• Entreprise : ${formData.companyName || "Non spécifiée"}\n` +
                 `• Profil : ${formData.profile}\n` +
                 `• Besoins/Message : ${formData.message || "Aucun message laissé."}`;
    
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="relative bg-background pt-32 pb-24 overflow-hidden">
      
      {/* MICRO-ANIMATIONS CSS POUR L'ACCÉLÉRATION ET LES FLUX */}
      <style jsx global>{`
        @keyframes dynamicFlow {
          0% { stroke-dashoffset: 100; opacity: 0.3; }
          50% { opacity: 0.8; }
          100% { stroke-dashoffset: 0; opacity: 0.3; }
        }
        @keyframes speedLines {
          0% { transform: translateX(-10px); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateX(15px); opacity: 0; }
        }
        @keyframes iconPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        
        .anim-flow-fast { animation: dynamicFlow 1.5s linear infinite; }
        .anim-speed-line { animation: speedLines 1.2s ease-in-out infinite; }
        .group:hover .anim-hover-pulse { animation: iconPulse 2s ease-in-out infinite; }

        /* Effet de propagation douce et visibilité maximale des icônes au survol */
        .group:hover .accel-node-bg { fill: var(--brand-green); fill-opacity: 0.15; stroke: var(--brand-green); stroke-width: 1.5; transition: all 0.4s ease; }
        .group:hover .accel-icon { stroke: var(--brand-green); fill: var(--brand-green); fill-opacity: 0.1; transition: all 0.3s ease; }
        .group:hover .accel-main-vector { stroke: var(--brand-gold); stroke-width: 3; transition: all 0.5s ease; }
      `}</style>

      {/* HEADER ET SVG D'ACCÉLÉRATION INDUSTRIELLE */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block mb-1">
              Industrial Collaboration
            </span>
            <h1 className="font-sans text-4xl font-black tracking-tight text-brand-dark sm:text-5xl lg:text-6xl leading-none">
              Accelerating the <br />
              <span className="text-brand-green">Circular Economy together.</span>
            </h1>
            <div className="h-[2px] w-20 bg-brand-green" />
            <p className="font-sans text-base sm:text-lg text-brand-dark/70 leading-relaxed pt-2">
              GreenCycle Cameroon Ltd is committed to creating sustainable environmental solutions through waste management, recycling, circular economy initiatives, climate action, and green job creation.
            </p>
          </div>

          {/* SVG d'Accélération et Vélocité des Flux Circulaires */}
          <div className="lg:col-span-5 relative border border-brand-green/10 bg-brand-bgLight/10 p-6 min-h-[360px] flex items-center justify-center overflow-hidden group">
            <div className="absolute top-0 left-0 w-4 h-[1px] bg-brand-gold/40" />
            <div className="absolute top-0 left-0 w-[1px] h-4 bg-brand-gold/40" />
            
            <svg viewBox="0 0 400 400" className="w-full max-w-[290px] h-auto relative z-10 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="accelGradient" x1="0" y1="300" x2="400" y2="100">
                  <stop offset="0%" stopColor="var(--brand-dark)" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="var(--brand-green)" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="var(--brand-gold)" stopOpacity="1" />
                </linearGradient>
              </defs>

              <line x1="50" y1="120" x2="120" y2="120" stroke="var(--brand-green)" strokeWidth="1" className="opacity-20 anim-speed-line" />
              <line x1="30" y1="200" x2="150" y2="200" stroke="var(--brand-dark)" strokeWidth="1.5" className="opacity-10 anim-speed-line" style={{ animationDelay: "0.4s" }} />
              <line x1="60" y1="280" x2="110" y2="280" stroke="var(--brand-gold)" strokeWidth="1" className="opacity-20 anim-speed-line" style={{ animationDelay: "0.2s" }} />

              <path 
                d="M 40 320 C 120 320, 160 240, 240 140 C 280 90, 320 70, 360 60" 
                stroke="url(#accelGradient)" 
                strokeWidth="2.5" 
                fill="none"
                className="accel-main-vector"
              />
              
              <path 
                d="M 40 320 C 120 320, 160 240, 240 140 C 280 90, 320 70, 360 60" 
                stroke="white" 
                strokeWidth="1.5" 
                strokeDasharray="8 8" 
                fill="none"
                className="anim-flow-fast"
              />

              <g transform="translate(70, 320)">
                <circle cx="0" cy="0" r="22" fill="white" stroke="var(--brand-dark)" strokeWidth="1" className="accel-node-bg" />
                <Factory className="h-4 w-4 text-brand-dark absolute -translate-x-2 -translate-y-2 accel-icon" />
              </g>

              <g transform="translate(190, 200)">
                <circle cx="0" cy="0" r="26" fill="white" stroke="var(--brand-green)" strokeWidth="1" className="accel-node-bg" />
                <FastForward className="h-5 w-5 text-brand-green absolute -translate-x-2.5 -translate-y-2.5 accel-icon anim-hover-pulse" />
              </g>

              <g transform="translate(320, 80)">
                <circle cx="0" cy="0" r="24" fill="white" stroke="var(--brand-gold)" strokeWidth="1" className="accel-node-bg" />
                <Zap className="h-5 w-5 text-brand-gold absolute -translate-x-2.5 -translate-y-2.5 accel-icon" />
              </g>
              
              <path d="M 355 55 L 365 60 L 358 70" stroke="var(--brand-gold)" strokeWidth="2" fill="none" />
            </svg>
          </div>

        </div>
      </div>

      {/* GRILLE DES TYPOLOGIES DE PARTENARIATS */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {partnerTypes.map((partner, idx) => (
            <div 
              key={idx} 
              className="border border-brand-green/10 bg-background p-8 flex flex-col justify-between relative group transition-all duration-300 hover:border-brand-green/30"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-[0.02] bg-[radial-gradient(#0A602F_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
              
              <div className="space-y-6 relative z-10">
                <div className="h-12 w-12 rounded-none bg-brand-bgLight flex items-center justify-center border border-brand-green/10 transition-colors duration-300 group-hover:bg-brand-green/10">
                  {partner.icon}
                </div>
                
                <div className="space-y-2">
                  <span className="font-mono text-[10px] font-bold text-brand-gold uppercase tracking-widest block">
                    {partner.subtitle}
                  </span>
                  <h3 className="font-sans text-xl font-black text-brand-dark tracking-tight transition-colors duration-300 group-hover:text-brand-green">
                    {partner.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-brand-dark/70 leading-relaxed">
                    {partner.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-brand-green/5">
                  {partner.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs text-brand-dark/80 font-sans">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-green shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 relative z-10">
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-dark hover:text-brand-green tracking-wider uppercase transition-colors duration-200"
                >
                  Initiate Engagement
                  <ArrowUpRight className="h-3.5 w-3.5 text-brand-gold transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FORMULAIRE DE PRE-QUALIFICATION */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="border border-brand-green/10 bg-brand-bgLight/40 p-8 sm:p-12 relative">
          <div className="absolute top-0 left-0 w-6 h-[1px] bg-brand-gold/40" />
          <div className="absolute top-0 left-0 w-[1px] h-6 bg-brand-gold/40" />
          
          <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
            <h2 className="font-sans text-2xl sm:text-3xl font-black text-brand-dark tracking-tight">
              Let's Build a Custom Integration Plan
            </h2>
            <p className="font-sans text-xs sm:text-sm text-brand-dark/70 leading-relaxed">
              Fill out your corporate intent below. Submitting this form will directly open a secure routing link to our WhatsApp service pipeline (+237 6 98 52 31 80) for instant processing.
            </p>
          </div>

          <form className="grid grid-cols-1 sm:grid-cols-2 gap-6" onSubmit={handleWhatsAppSubmit}>
            <div className="space-y-1">
              <label className="font-sans text-[10px] font-bold text-brand-dark/60 uppercase tracking-wider">Company Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-background border border-brand-green/10 px-4 py-3 font-sans text-sm rounded-none focus:outline-none focus:border-brand-green transition-colors" 
                placeholder="e.g., Africa Manufacturing S.A."
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              />
            </div>

            <div className="space-y-1">
              <label className="font-sans text-[10px] font-bold text-brand-dark/60 uppercase tracking-wider">Partnership Profile</label>
              <select 
                className="w-full bg-background border border-brand-green/10 px-4 py-3 font-sans text-sm rounded-none focus:outline-none focus:border-brand-green transition-colors appearance-none"
                value={formData.profile}
                onChange={(e) => setFormData({ ...formData, profile: e.target.value })}
              >
                <option>Industrial Waste Supplier</option>
                <option>Institutional Partner / NGO</option>
                <option>B2B Material Offtaker</option>
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="font-sans text-[10px] font-bold text-brand-dark/60 uppercase tracking-wider">Operational Requirements / Message</label>
              <textarea 
                rows={4} 
                required
                className="w-full bg-background border border-brand-green/10 p-4 font-sans text-sm rounded-none focus:outline-none focus:border-brand-green transition-colors resize-none" 
                placeholder="Outline estimated monthly tonnage, raw material targets, or certification mandates..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>

            <div className="sm:col-span-2 pt-4">
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-brand-green bg-brand-green text-white font-sans text-sm font-bold transition-all duration-300 hover:bg-brand-dark hover:border-brand-dark rounded-none">
                Submit & Open via WhatsApp
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  );
}