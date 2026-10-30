"use client";

import { Truck, Factory, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const poles = [
    {
      id: "logistics",
      tag: "Pillar 01",
      title: "Waste Collection & Logistics",
      subtitle: "Securing the raw material supply chain at the source",
      desc: "Our field operations build the foundation of the circular economy. We deploy structured sorting infrastructures and optimization logistics to capture urban and industrial waste before it damages local ecosystems.",
      features: [
        "Modern urban waste collection networks in key Cameroonian municipalities.",
        "Strategic corporate waste management partnerships with industries.",
        "Source segregation models maximizing material purity from day one.",
        "Real-time volume tracking and ecological footprint monitoring."
      ],
      icon: Truck,
      metric: "Structured Sourcing Network",
      svg: (
        <svg viewBox="0 0 400 320" className="w-full max-w-[280px] h-auto relative z-10 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="160" r="110" fill="var(--brand-bgLight)" className="opacity-40 transition-colors duration-500 group-hover:fill-brand-green/10" />
          <path d="M 90 200 L 310 200" stroke="var(--brand-green)" strokeWidth="1.5" strokeDasharray="4 4" className="opacity-40" />
          <path d="M 120 130 C 160 100, 240 100, 280 130" stroke="var(--brand-gold)" strokeWidth="2" strokeDasharray="6 4" className="anim-flow-line" />
          
          <g transform="translate(130, 135)" className="anim-truck-bounce">
            <path d="M 100 25 L 120 25 L 128 45 L 128 65 L 95 65 Z" fill="var(--brand-dark)" />
            <path d="M 102 29 L 116 29 L 121 42 L 102 42 Z" fill="white" fillOpacity="0.6" />
            <rect x="15" y="10" width="76" height="55" rx="2" fill="var(--brand-green)" className="transition-colors duration-300 group-hover:fill-brand-gold" />
            <rect x="25" y="65" width="95" height="5" fill="var(--brand-gold)" className="transition-colors duration-300 group-hover:fill-brand-green" />
            <circle cx="40" cy="73" r="9" fill="var(--brand-dark)" stroke="white" strokeWidth="2" />
            <circle cx="40" cy="73" r="3" fill="var(--brand-gold)" />
            <circle cx="75" cy="73" r="9" fill="var(--brand-dark)" stroke="white" strokeWidth="2" />
            <circle cx="75" cy="73" r="3" fill="var(--brand-gold)" />
            <circle cx="112" cy="73" r="9" fill="var(--brand-dark)" stroke="white" strokeWidth="2" />
            <circle cx="112" cy="73" r="3" fill="var(--brand-gold)" />
          </g>

          <g transform="translate(290, 110)">
            <path d="M 12 0 C 5.3 0, 0 5.3, 0 12 C 0 21, 12 32, 12 32 C 12 32, 24 21, 24 12 C 24 5.3, 18.7 0, 12 0 Z" fill="var(--brand-gold)" />
            <circle cx="12" cy="12" r="4" fill="white" />
          </g>
        </svg>
      )
    },
    {
      id: "recycling",
      tag: "Pillar 02",
      title: "Industrial Recycling & Processing",
      subtitle: "Scientific engineering transforming waste into high-purity assets",
      desc: "Inside our specialized recovery centers, waste undergoes transformation. We utilize strict mechanical and advanced processing methodologies to turn discarded materials into high-grade industrial resources.",
      features: [
        "Advanced post-consumer plastic processing (PET, HDPE, PP).",
        "Organic waste treatment and high-yield agricultural transformation.",
        "Strict quality control protocols matching global circular standards.",
        "Zero-contamination processing lines managed by specialized teams."
      ],
      icon: Factory,
      metric: "Advanced Mechanical Processing",
      svg: (
        <svg viewBox="0 0 400 320" className="w-full max-w-[280px] h-auto relative z-10 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="160" r="110" fill="var(--brand-bgLight)" className="opacity-40 transition-colors duration-500 group-hover:fill-brand-green/10" />
          
          <g transform="translate(110, 120)">
            <rect x="25" y="10" width="12" height="40" fill="var(--brand-dark)" />
            <rect x="45" y="0" width="12" height="50" fill="var(--brand-dark)" />
            <line x1="45" y1="8" x2="57" y2="8" stroke="var(--brand-gold)" strokeWidth="2" />
            <path d="M 10 50 L 110 50 L 110 110 L 10 110 Z" fill="var(--brand-green)" className="transition-colors duration-300 group-hover:fill-brand-dark" />
            <path d="M 10 50 L 35 35 L 35 50 L 60 35 L 60 50 L 85 35 L 85 50 L 110 50" stroke="var(--brand-green)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-colors duration-300 group-hover:stroke-brand-gold" />
            <rect x="25" y="65" width="15" height="25" fill="var(--brand-bgLight)" />
            <rect x="50" y="65" width="15" height="25" fill="var(--brand-bgLight)" />
            <rect x="75" y="65" width="15" height="25" fill="var(--brand-bgLight)" />
          </g>

          <g transform="translate(265, 205)" className="anim-gear-rotate">
            <circle cx="0" cy="0" r="24" stroke="var(--brand-gold)" strokeWidth="5" strokeDasharray="8 6" fill="var(--background)" />
            <circle cx="0" cy="0" r="12" fill="var(--brand-dark)" />
            <circle cx="0" cy="0" r="4" fill="white" />
          </g>
        </svg>
      )
    },
    {
      id: "products",
      tag: "Pillar 03",
      title: "Eco-Products & Finished Goods",
      subtitle: "Closing the loop with sustainable manufacturing",
      desc: "We don't just process raw waste; we engineer the final product. GreenCycle converts recycled polymers and materials into durable goods designed for regional construction, infrastructure, and agriculture.",
      features: [
        "Durable construction materials engineered from recycled matrices.",
        "Eco-designed packaging solutions for forward-thinking brands.",
        "Organic soil conditioners and bio-fertilizers for local farming.",
        "100% traceable, carbon-optimized regional product distribution."
      ],
      icon: Layers,
      metric: "100% Circular Finished Assets",
      svg: (
        <svg viewBox="0 0 400 320" className="w-full max-w-[280px] h-auto relative z-10 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="160" r="110" fill="var(--brand-bgLight)" className="opacity-40 transition-colors duration-500 group-hover:fill-brand-green/10" />
          
          <g transform="translate(150, 110)" className="anim-material-pulse">
            <polygon points="50,0 100,25 50,50 0,25" fill="var(--brand-gold)" opacity="0.8" stroke="var(--brand-dark)" strokeWidth="1" />
            <polygon points="0,25 50,50 50,105 0,80" fill="var(--brand-green)" stroke="var(--brand-dark)" strokeWidth="1" />
            <polygon points="50,50 100,25 100,80 50,105" fill="var(--brand-dark)" stroke="var(--brand-green)" strokeWidth="1" />
          </g>

          <g transform="translate(235, 90)" className="anim-leaf-sway">
            <path d="M 0 30 C 10 10, 35 5, 45 0 C 40 20, 25 40, 0 45 Z" fill="var(--brand-green)" />
            <path d="M 0 30 L 32 12" stroke="var(--brand-bgLight)" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <g transform="translate(125, 115) scale(-1, 1)" className="anim-leaf-sway-reverse">
            <path d="M 0 30 C 10 10, 35 5, 45 0 C 40 20, 25 40, 0 45 Z" fill="var(--brand-gold)" />
          </g>
        </svg>
      )
    }
  ];

  return (
    <div className="relative bg-background pt-32 pb-24 overflow-hidden">
      
      {/* INJECTION DES MICRO-ANIMATIONS CSS MAÎTRISÉES */}
      <style jsx global>{`
        @keyframes flowLine {
          from { stroke-dashoffset: 40; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes truckBounce {
          0%, 100% { transform: translate(130px, 135px); }
          50% { transform: translate(130px, 131px); }
        }
        @keyframes gearRotate {
          from { transform: translate(265px, 205px) rotate(0deg); }
          to { transform: translate(265px, 205px) rotate(360deg); }
        }
        @keyframes materialPulse {
          0%, 100% { transform: translate(150px, 110px) scale(1); }
          50% { transform: translate(148px, 108px) scale(1.04); }
        }
        @keyframes leafSway {
          0%, 100% { transform: translate(235px, 90px) rotate(0deg); }
          50% { transform: translate(235px, 90px) rotate(7deg); }
        }
        @keyframes leafSwayReverse {
          0%, 100% { transform: translate(125px, 115px) scale(-1, 1) rotate(0deg); }
          50% { transform: translate(125px, 115px) scale(-1, 1) rotate(-7deg); }
        }
        @keyframes industrialLightRotate {
          from { transform: translate(200px, 200px) rotate(0deg); }
          to { transform: translate(200px, 200px) rotate(360deg); }
        }
        @keyframes industrialLightPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.03); }
        }

        /* Animations structurelles natives et continues */
        .anim-flow-line { animation: flowLine 2s linear infinite; }
        .anim-industrial-light-pulse { 
          animation: industrialLightPulse 5s ease-in-out infinite;
          transform-origin: center;
        }

        /* Déclenchements au survol via la classe .group parente */
        .group:hover .anim-truck-bounce { animation: truckBounce 1.8s ease-in-out infinite; }
        .group:hover .anim-gear-rotate { animation: gearRotate 6s linear infinite; }
        .group:hover .anim-material-pulse { animation: materialPulse 3s ease-in-out infinite; }
        .group:hover .anim-leaf-sway { animation: leafSway 2.5s ease-in-out infinite; transform-origin: bottom left; }
        .group:hover .anim-leaf-sway-reverse { animation: leafSwayReverse 2.5s ease-in-out infinite; transform-origin: bottom right; }
        
        /* Rotation immersive continue pour le puits hélicoïdal */
        .anim-industrial-light-rotate { 
          animation: industrialLightRotate 40s linear infinite; 
          transform-origin: center;
        }
        .group:hover .anim-industrial-light-rotate {
          animation-duration: 15s; /* Accélération douce au survol */
        }
      `}</style>
      
      {/* HEADER DE LA PAGE ET SON STRUCTURE CYLINDRIQUE INTERACTIVE */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bloc Texte d'intro (Col 7) */}
          <div className="lg:col-span-7 space-y-4">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block mb-1">
              Our Ecosystem
            </span>
            <h1 className="font-sans text-4xl font-black tracking-tight text-brand-dark sm:text-5xl lg:text-6xl leading-none">
              Industrial Solutions <br />
              <span className="text-brand-green">For a Circular Economy.</span>
            </h1>
            <div className="h-[2px] w-20 bg-brand-green" />
            <p className="font-sans text-base sm:text-lg text-brand-dark/70 leading-relaxed pt-2">
              GreenCycle Cameroon Ltd operates an integrated end-to-end operational model. From strategic sorting and logistics to high-yield industrial processing, we build dependable structures that scale environmental performance.
            </p>
          </div>

          {/* SVG Réplique Vectorielle de la Structure Cylindrique (Col 5) */}
          <div className="lg:col-span-5 relative border border-brand-green/10 bg-brand-bgLight/10 p-2 min-h-[340px] flex items-center justify-center overflow-hidden group">
            {/* Équerres géométriques industrielles d'accentuation */}
            <div className="absolute top-0 right-0 w-4 h-[1px] bg-brand-gold/40" />
            <div className="absolute top-0 right-0 w-[1px] h-4 bg-brand-gold/40" />
            <div className="absolute bottom-0 left-0 w-4 h-[1px] bg-brand-green/30" />
            <div className="absolute bottom-0 left-0 w-[1px] h-4 bg-brand-green/30" />
            
            <svg viewBox="0 0 400 400" className="w-full max-w-[320px] h-auto relative z-10 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="skyVoidEye" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="white" />
                  <stop offset="70%" stopColor="var(--brand-bgLight)" />
                  <stop offset="100%" stopColor="var(--brand-dark)" stopOpacity="0.1" />
                </radialGradient>
              </defs>

              {/* Fond du tunnel obscur */}
              <circle cx="200" cy="200" r="180" fill="var(--brand-dark)" />

              {/* Groupe global en rotation continue lente (Accélère délicatement au hover global) */}
              <g className="anim-industrial-light-rotate">
                {/* Anneau Extérieur 01 */}
                <g className="opacity-90">
                  <circle cx="0" cy="0" r="175" stroke="white" strokeWidth="10" strokeDasharray="32 16" />
                  <circle cx="0" cy="0" r="166" stroke="var(--brand-gold)" strokeWidth="1.5" strokeDasharray="32 16" />
                </g>

                {/* Anneau Intermédiaire 02 */}
                <g className="opacity-85">
                  <circle cx="0" cy="0" r="142" stroke="white" strokeWidth="12" strokeDasharray="26 13" />
                  <circle cx="0" cy="0" r="131" stroke="var(--brand-gold)" strokeWidth="1" strokeDasharray="26 13" />
                </g>

                {/* Anneau Intermédiaire 03 (Transition Verte) */}
                <g className="opacity-80">
                  <circle cx="0" cy="0" r="110" stroke="white" strokeWidth="12" strokeDasharray="20 10" />
                  <circle cx="0" cy="0" r="100" stroke="var(--brand-green)" strokeWidth="2" strokeDasharray="20 10" />
                </g>

                {/* Anneau Intérieur Sommet 04 */}
                <g className="opacity-95">
                  <circle cx="0" cy="0" r="78" stroke="white" strokeWidth="8" strokeDasharray="14 8" />
                  <circle cx="0" cy="0" r="70" stroke="var(--brand-gold)" strokeWidth="1" strokeDasharray="14 8" />
                </g>

                {/* Poutres structurales de fuite */}
                <g stroke="white" strokeWidth="3.5" className="opacity-75">
                  <line x1="0" y1="-180" x2="0" y2="-78" />
                  <line x1="0" y1="78" x2="0" y2="180" />
                  <line x1="-180" y1="0" x2="-78" y2="0" />
                  <line x1="78" y1="0" x2="180" y2="0" />
                  
                  {/* Diagonales de contre-plongée */}
                  <line x1="-127" y1="-127" x2="-55" y2="-55" />
                  <line x1="55" y1="55" x2="127" y2="127" />
                  <line x1="127" y1="-127" x2="55" y2="-55" />
                  <line x1="-55" y1="55" x2="-127" y2="127" />
                </g>
              </g>

              {/* Centre indépendant fixe : Le Puits de lumière à pulsation organique */}
              <circle cx="200" cy="200" r="58" fill="url(#skyVoidEye)" />
              <circle cx="200" cy="200" r="57" stroke="var(--brand-green)" strokeWidth="2" className="anim-industrial-light-pulse" />
              <circle cx="200" cy="200" r="48" fill="white" className="opacity-50" />
            </svg>
          </div>

        </div>
      </div>

      {/* DÉPLOIEMENT DES PÔLES D'ACTIVITÉ */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        {poles.map((pole, idx) => {
          const PoleIcon = pole.icon;
          const isEven = idx % 2 === 0;

          return (
            <section 
              key={pole.id} 
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border border-brand-green/10 bg-brand-bgLight/40 p-8 sm:p-12 relative group transition-all duration-300 hover:border-brand-green/30 hover:bg-brand-bgLight/60"
            >
              <div className="absolute top-0 left-0 w-6 h-[1px] bg-brand-gold/50" />
              <div className="absolute top-0 left-0 w-[1px] h-6 bg-brand-gold/50" />
              <div className="absolute bottom-0 right-0 w-6 h-[1px] bg-brand-gold/50" />
              <div className="absolute bottom-0 right-0 w-[1px] h-6 bg-brand-gold/50" />

              {/* Contenu Textuel */}
              <div className={`lg:col-span-7 space-y-4 ${isEven ? "" : "lg:order-last"}`}>
                <span className="font-mono text-xs font-bold text-brand-gold uppercase tracking-widest block">
                  {pole.tag}
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl font-black text-brand-dark tracking-tight transition-colors duration-300 group-hover:text-brand-green">
                  {pole.title}
                </h2>
                <p className="font-sans text-xs sm:text-sm font-bold text-brand-green uppercase tracking-wider">
                  {pole.subtitle}
                </p>
                <p className="font-sans text-sm sm:text-base text-brand-dark/70 leading-relaxed pt-2">
                  {pole.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                  {pole.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
                      <span className="font-sans text-xs sm:text-sm text-brand-dark/80 leading-snug">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bloc Visuel avec SVG Thématique Évolutif */}
              <div className="lg:col-span-5 border border-brand-green/10 bg-background p-6 flex flex-col justify-between min-h-[340px] relative overflow-hidden transition-all duration-500 group-hover:border-brand-green/30">
                <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#0A602F_1px,transparent_1px)] [background-size:12px_12px]" />
                
                {pole.svg}

                <div className="space-y-1 relative z-10 pt-4 border-t border-brand-green/5 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[9px] tracking-widest uppercase text-brand-dark/40 block">
                      Operational Metric
                    </span>
                    <div className="font-sans text-sm font-bold text-brand-dark group-hover:text-brand-green transition-colors duration-300">
                      {pole.metric}
                    </div>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-green/10 bg-brand-bgLight transition-all duration-300 group-hover:bg-brand-green group-hover:border-transparent">
                    <PoleIcon className="h-4 w-4 text-brand-green transition-colors duration-300 group-hover:text-white" />
                  </div>
                </div>
              </div>

            </section>
          );
        })}
      </div>

      {/* FOOTER INTERNE DE REDIRECTION */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24 text-center">
        <div className="inline-block border border-brand-green/10 bg-brand-bgLight px-8 py-6 max-w-2xl relative group/footer">
          <p className="font-sans text-sm text-brand-dark/70">
            Want to review our concrete environmental impact metrics, carbon credits framework, and see how our industrial solutions map directly to the United Nations SDGs?
          </p>
          <div className="mt-4">
            <Link 
              href="/impact" 
              className="inline-flex items-center gap-2 font-sans text-sm font-bold text-brand-green hover:text-brand-dark transition-colors"
            >
              Analyze Our Environmental Impact <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/footer:translate-x-2" />
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}