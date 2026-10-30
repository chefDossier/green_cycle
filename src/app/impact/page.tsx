"use client";

import { Leaf, Globe, ShieldCheck, BarChart3, ChevronRight, Award, Flame, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function ImpactPage() {
  const metrics = [
    { value: "12,400+", label: "Tons of Waste Diverted", desc: "Successfully extracted from Cameroonian municipal and industrial streams." },
    { value: "8,900+", label: "CO₂ Tons Mitigated", desc: "Calculated through strict lifecycle displacement protocols." },
    { value: "350+", label: "Green Jobs Created", desc: "Formalized field collection and specialized technical plant operations." },
    { value: "100%", label: "Traceable Chain", desc: "From localized source-sorting to high-purity industrial output." }
  ];

  const sdgs = [
    {
      number: "11",
      title: "Sustainable Cities",
      desc: "Reducing the environmental impact of urban centers through structured, high-volume municipal waste logistics.",
      color: "bg-[#F99D26]",
    },
    {
      number: "12",
      title: "Responsible Consumption",
      desc: "Transforming regional post-consumer and industrial polymers back into high-grade finished manufacturing assets.",
      color: "bg-[#CF8D2A]",
    },
    {
      number: "13",
      title: "Climate Action",
      desc: "Directly mitigating methane emissions from uncontrolled landfills through standardized processing pipelines.",
      color: "bg-[#48773E]",
    },
    {
      number: "15",
      title: "Life on Land",
      desc: "Stopping plastic fragmentation pollution from degrading regional Cameroonian soil and riparian ecosystems.",
      color: "bg-[#3EB049]",
    }
  ];

  return (
    <div className="relative bg-background pt-32 pb-24 overflow-hidden">
      
      {/* INJECTION DES MICRO-ANIMATIONS ET STYLES INTERACTIFS */}
      <style jsx global>{`
        .eco-node { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); fill: #A3AED0; opacity: 0.4; }
        .eco-line { transition: all 0.5s ease; stroke: var(--brand-green); opacity: 0.15; stroke-dasharray: 4 4; }
        .main-contour { transition: all 0.6s ease; fill: url(#footGradient); stroke: var(--brand-green); opacity: 0.2; }
        
        /* Propagation douce et visibilité accrue au survol global du conteneur (Inspiré de image_85bdbb.png) */
        .group:hover .main-contour { opacity: 0.35; stroke-width: 1.5; }
        .group:hover .eco-line { opacity: 0.4; stroke-dasharray: 0; }
        
        .group:hover .node-primary { fill: var(--brand-green); opacity: 1; }
        .group:hover .node-secondary { fill: var(--brand-dark); opacity: 1; }
        .group:hover .node-accent { fill: var(--brand-gold); opacity: 1; }
        
        @keyframes svgRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes svgPulse { 0%, 100% { r: 4; opacity: 0.4; } 50% { r: 7; opacity: 0.8; } }
        
        .anim-spin-node { transform-origin: center; }
        .group:hover .anim-spin-node { animation: svgRotate 12s linear infinite; }
        .anim-pulse-node { animation: svgPulse 3s ease-in-out infinite; }
      `}</style>

      {/* HEADER DE LA PAGE ET GRILLE EMBREINTE VECTORIELLE COMPLEXE */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block mb-1">
              Environmental Performance
            </span>
            <h1 className="font-sans text-4xl font-black tracking-tight text-brand-dark sm:text-5xl lg:text-6xl leading-none">
              Measurable Impact. <br />
              <span className="text-brand-green">Verified Sustainability.</span>
            </h1>
            <div className="h-[2px] w-20 bg-brand-green" />
            <p className="font-sans text-base sm:text-lg text-brand-dark/70 leading-relaxed pt-2">
              At GreenCycle Cameroon Ltd, sustainability isn't an abstract corporate statement. We track every ton, measure every displacement, and audit every operational variable to provide flawless environmental data matching global compliance frameworks.
            </p>
          </div>

          {/* SVG Empreinte Écologique Vectorielle (image_85bdbb.png) */}
          <div className="lg:col-span-5 relative border border-brand-green/10 bg-brand-bgLight/10 p-6 min-h-[460px] flex items-center justify-center overflow-hidden group">
            <div className="absolute top-0 left-0 w-4 h-[1px] bg-brand-gold/40" />
            <div className="absolute top-0 left-0 w-[1px] h-4 bg-brand-gold/40" />
            <div className="absolute bottom-0 right-0 w-4 h-[1px] bg-brand-gold/40" />
            <div className="absolute bottom-0 right-0 w-[1px] h-4 bg-brand-gold/40" />
            
            <svg viewBox="0 0 400 600" className="w-full max-w-[310px] h-auto relative z-10 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="footGradient" x1="200" y1="500" x2="200" y2="50">
                  <stop offset="0%" stopColor="var(--brand-dark)" stopOpacity="0.02" />
                  <stop offset="50%" stopColor="var(--brand-green)" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="var(--brand-green)" stopOpacity="0.08" />
                </linearGradient>
                <radialGradient id="hoverGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--brand-green)" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="var(--brand-green)" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Halo lumineux */}
              <path
                d="M 200 120 C 110 140, 90 280, 130 380 C 150 430, 130 480, 160 540 C 210 580, 290 570, 310 510 C 330 440, 290 370, 310 280 C 330 190, 290 110, 200 120 Z"
                fill="url(#hoverGlow)"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              />

              {/* Silhouette de base de l'empreinte */}
              <path
                d="M 200 120 C 110 140, 90 280, 130 380 C 150 430, 130 480, 160 540 C 210 580, 290 570, 310 510 C 330 440, 290 370, 310 280 C 330 190, 290 110, 200 120 Z"
                className="main-contour"
                strokeWidth="1"
              />

              {/* Réseau de maillage technique reliant les indicateurs */}
              <g>
                <path d="M 155 60 L 200 150 L 150 220 L 220 280 L 170 360 L 230 440 L 200 520" className="eco-line" />
                <path d="M 220 50 L 200 150 L 260 210 L 220 280 L 270 370 L 230 440 L 250 510" className="eco-line" />
                <path d="M 275 65 L 260 210 L 150 220 M 220 280 L 280 270 M 170 360 L 270 370" className="eco-line" />
                <path d="M 320 100 L 285 160 L 260 210" className="eco-line" />
                <path d="M 350 145 L 285 160" className="eco-line" />
              </g>

              {/* Les 5 orteils (Top Nodes RSE) */}
              {/* Gros orteil : Énergie propre */}
              <g transform="translate(155, 60)">
                <circle cx="0" cy="0" r="32" className="eco-node node-primary" />
                <line x1="0" y1="16" x2="0" y2="-4" stroke="white" strokeWidth="2" />
                <g className="anim-spin-node" transform="translate(0, -4)">
                  <line x1="0" y1="0" x2="0" y2="-14" stroke="white" strokeWidth="1.5" />
                  <line x1="0" y1="0" x2="12" y2="7" stroke="white" strokeWidth="1.5" />
                  <line x1="0" y1="0" x2="-12" y2="7" stroke="white" strokeWidth="1.5" />
                </g>
              </g>

              {/* 2ème orteil : Économie circulaire */}
              <g transform="translate(220, 50)">
                <circle cx="0" cy="0" r="24" className="eco-node node-secondary" />
                <path d="M -8 -2 C -8 -8, 8 -8, 8 -2 C 8 4, -5 4, -5 1" stroke="white" strokeWidth="2" fill="none" />
                <path d="M -8 0 L -5 3 L -2 0" stroke="white" strokeWidth="2" fill="none" />
              </g>

              {/* 3ème orteil : Écosystèmes & Sol */}
              <g transform="translate(275, 65)">
                <circle cx="0" cy="0" r="20" className="eco-node node-primary" />
                <path d="M 0 -10 C 6 -10, 8 -2, 0 8 C -8 -2, -6 -10, 0 -10 Z M 0 -10 L 0 8" fill="white" />
              </g>

              {/* 4ème orteil : Climat */}
              <g transform="translate(320, 100)">
                <circle cx="0" cy="0" r="16" className="eco-node node-accent" />
                <path d="M 2 -7 L -4 1 L 0 1 L -2 7 L 4 -1 L 0 -1 Z" fill="var(--brand-dark)" />
              </g>

              {/* 5ème orteil : Intégration data */}
              <g transform="translate(350, 145)">
                <circle cx="0" cy="0" r="11" className="eco-node node-secondary" />
                <circle cx="0" cy="0" r="3" fill="white" />
              </g>

              {/* Composants internes du corps de l'empreinte */}
              {/* Centre supérieur : Panneaux Solaires */}
              <g transform="translate(200, 150)">
                <rect x="-24" y="-16" width="48" height="32" rx="2" className="eco-node node-secondary" />
                <line x1="-24" y1="0" x2="24" y2="0" stroke="white" strokeWidth="1" opacity="0.5" />
                <line x1="-12" y1="-16" x2="-12" y2="16" stroke="white" strokeWidth="1" opacity="0.5" />
                <line x1="12" y1="-16" x2="12" y2="16" stroke="white" strokeWidth="1" opacity="0.5" />
              </g>

              <g transform="translate(150, 220)">
                <circle cx="0" cy="0" r="22" className="eco-node node-primary" />
                <path d="M -9 4 L -9 11 L 9 11 L 9 4 L 0 -5 Z" fill="white" />
              </g>

              <g transform="translate(260, 210)">
                <circle cx="0" cy="0" r="25" className="eco-node node-secondary" />
                <line x1="0" y1="12" x2="0" y2="-4" stroke="white" strokeWidth="2" />
                <circle cx="0" cy="-4" r="8" fill="white" />
                <circle cx="-5" cy="1" r="6" fill="white" />
                <circle cx="5" cy="1" r="6" fill="white" />
              </g>

              {/* Centre / Voûte : Audit & Metrics */}
              <g transform="translate(220, 280)">
                <circle cx="0" cy="0" r="28" className="eco-node node-accent" />
                <rect x="-10" y="-4" width="5" height="14" fill="var(--brand-dark)" />
                <rect x="-1" y="-10" width="5" height="20" fill="var(--brand-dark)" />
                <rect x="8" y="2" width="5" height="8" fill="var(--brand-dark)" />
              </g>

              <g transform="translate(145, 295)">
                <circle cx="0" cy="0" r="14" className="eco-node node-primary" />
                <path d="M -5 0 L 5 0 M 0 -5 L 0 5" stroke="white" strokeWidth="2" />
              </g>

              {/* Logistique & Transport décarboné */}
              <g transform="translate(170, 370)">
                <rect x="-26" y="-15" width="52" height="30" rx="15" className="eco-node node-secondary" />
                <path d="M -12 3 L -10 -4 L 8 -4 L 12 3 Z" fill="white" />
                <circle cx="-6" cy="5" r="3.5" fill="var(--brand-dark)" />
                <circle cx="6" cy="5" r="3.5" fill="var(--brand-dark)" />
              </g>

              <g transform="translate(260, 375)">
                <circle cx="0" cy="0" r="20" className="eco-node node-primary" />
                <path d="M 0 -9 C 5 -4, 7 2, 0 9 C -7 2, -5 -4, 0 -9 Z" fill="white" />
              </g>

              {/* Base / Talon : Vision Globale et Territoire */}
              <g transform="translate(210, 470)">
                <circle cx="0" cy="0" r="42" className="eco-node node-primary" />
                <circle cx="0" cy="0" r="35" stroke="white" strokeWidth="1.5" fill="none" opacity="0.4" />
                <path d="M -18 -8 C -13 -22, -3 -18, 2 -22 C 11 -18, 18 -22, 22 -8 C 18 4, 22 12, 11 22 C -3 18, -8 22, -20 12 Z" fill="white" opacity="0.2" />
                <path d="M -8 -4 C -4 -8, 4 -6, 6 -1 C 10 3, 2 10, -3 6 C -8 4, -12 1, -8 -4 Z" fill="white" />
              </g>

              {/* Micro-nœuds satellites scintillants */}
              <circle cx="115" cy="250" r="5" fill="var(--brand-green)" className="anim-pulse-node" />
              <circle cx="285" cy="415" r="4" fill="var(--brand-gold)" className="anim-pulse-node" style={{ animationDelay: "1s" }} />
              <circle cx="215" cy="100" r="4.5" fill="var(--brand-green)" className="anim-pulse-node" style={{ animationDelay: "1.5s" }} />
            </svg>
          </div>

        </div>
      </div>

      {/* EN-TÊTE DES CHIFFRES CLÉS (METRICS INFRASTRUCTURE) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => (
            <div 
              key={idx} 
              className="border border-brand-green/10 bg-brand-bgLight/30 p-6 relative group transition-all duration-300 hover:border-brand-green/30 hover:bg-brand-bgLight/50"
            >
              <div className="absolute top-0 left-0 w-4 h-[1px] bg-brand-gold/40" />
              <div className="absolute top-0 left-0 w-[1px] h-4 bg-brand-gold/40" />
              <div className="font-sans text-4xl font-black text-brand-dark tracking-tight transition-colors duration-300 group-hover:text-brand-green">
                {metric.value}
              </div>
              <div className="font-sans text-xs font-bold text-brand-gold uppercase tracking-wider mt-1.5 mb-2">
                {metric.label}
              </div>
              <p className="font-sans text-xs sm:text-sm text-brand-dark/70 leading-normal">
                {metric.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION CADRE INTERACTION UN SDGs (ONU) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-28">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-xs font-bold text-brand-gold uppercase tracking-widest block">
            Global Directives
          </span>
          <h2 className="font-sans text-3xl font-black text-brand-dark tracking-tight mt-1">
            Aligned with United Nations SDGs
          </h2>
          <p className="font-sans text-sm sm:text-base text-brand-dark/70 leading-relaxed mt-2">
            Our industrial footprint operates in explicit structural alignment with global targets, proving that circular solutions in Central Africa scale directly to international criteria.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sdgs.map((sdg, idx) => (
            <div 
              key={idx} 
              className="border border-brand-green/10 bg-background p-6 flex flex-col justify-between min-h-[250px] relative overflow-hidden group transition-all duration-300 hover:border-brand-green/30"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-[0.03] bg-[radial-gradient(#0A602F_1.5px,transparent_1.5px)] [background-size:16px_16px]" />
              
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className={`h-10 w-10 ${sdg.color} text-white flex items-center justify-center font-mono font-black text-lg`}>
                    {sdg.number}
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-brand-dark/30 uppercase font-bold">
                    UN Target
                  </span>
                </div>
                <div>
                  <h3 className="font-sans text-lg font-black text-brand-dark tracking-tight transition-colors duration-300 group-hover:text-brand-green">
                    {sdg.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-brand-dark/70 leading-relaxed mt-1.5">
                    {sdg.desc}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-brand-green/5 flex items-center justify-end relative z-10">
                <span className="font-sans text-[11px] font-bold text-brand-green tracking-wider uppercase opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  Detailed Target
                </span>
                <ChevronRight className="h-4 w-4 text-brand-gold ml-1 transform transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BLOCK TECHNIQUE EXTRA : CRÉDITS CARBONE ET COMPLIANCE AUDIT */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border border-brand-green/10 bg-brand-bgLight/40 p-8 sm:p-12 relative group">
          <div className="absolute top-0 right-0 w-6 h-[1px] bg-brand-gold/50" />
          <div className="absolute top-0 right-0 w-[1px] h-6 bg-brand-gold/50" />
          <div className="absolute bottom-0 left-0 w-6 h-[1px] bg-brand-gold/50" />
          <div className="absolute bottom-0 left-0 w-[1px] h-6 bg-brand-gold/50" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-brand-gold/10 flex items-center justify-center border border-brand-gold/20">
                  <Flame className="h-3.5 w-3.5 text-brand-gold" />
                </div>
                <span className="font-mono text-xs font-bold text-brand-gold uppercase tracking-widest">
                  Carbon Offsetting Integration
                </span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl font-black text-brand-dark tracking-tight">
                Rigorous Additionality & Carbon Credit Frameworks
              </h2>
              <p className="font-sans text-sm sm:text-base text-brand-dark/70 leading-relaxed">
                Every metric generated by our sorting and recovery infrastructure undergoes transparent processing aligned with international voluntary carbon market methodologies. We prove verifiable environmental additionality by preventing systemic raw materials from entering long-term landfill degradation.
              </p>
              <div className="flex flex-wrap gap-y-2 gap-x-6 pt-2">
                <div className="flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-brand-green" />
                  <span className="font-sans text-xs font-bold text-brand-dark/80">Verra & Gold Standard Alignment</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-brand-green" />
                  <span className="font-sans text-xs font-bold text-brand-dark/80">Third-Party Data Verification</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <Link 
                href="/contact" 
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-brand-green bg-brand-green text-white font-sans text-sm font-bold transition-all duration-300 hover:bg-brand-dark hover:border-brand-dark relative overflow-hidden group/btn"
              >
                Request Methodology Access
                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}