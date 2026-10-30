"use client";

import React from "react";

export default function GreenFootprintSVG() {
  return (
    <div className="w-full max-w-[340px] mx-auto p-4 relative group bg-background border border-brand-green/10">
      {/* Indicateurs d'angle industriels */}
      <div className="absolute top-0 left-0 w-3 h-[1px] bg-brand-gold/40" />
      <div className="absolute top-0 left-0 w-[1px] h-3 bg-brand-gold/40" />
      <div className="absolute bottom-0 right-0 w-3 h-[1px] bg-brand-gold/40" />
      <div className="absolute bottom-0 right-0 w-[1px] h-3 bg-brand-gold/40" />

      <svg
        viewBox="0 0 400 600"
        className="w-full h-auto relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Définitions des gradients et patterns pour l'effet éco-industriel */}
        <defs>
          <linearGradient id="footGradient" x1="200" y1="500" x2="200" y2="50">
            <stop offset="0%" stopColor="var(--brand-dark)" stopOpacity="0.03" />
            <stop offset="50%" stopColor="var(--brand-green)" stopOpacity="0.05" />
            <stop offset="100%" stopColor="var(--brand-green)" stopOpacity="0.1" />
          </linearGradient>
          
          <radialGradient id="hoverGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--brand-green)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--brand-green)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Styles dynamiques internes pour la propagation douce de la couleur */}
        <style>{`
          .eco-node { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); fill: #A3AED0; opacity: 0.4; }
          .eco-line { transition: all 0.5s ease; stroke: var(--brand-green); opacity: 0.15; stroke-dasharray: 4 4; }
          .main-contour { transition: all 0.6s ease; fill: url(#footGradient); stroke: var(--brand-green); opacity: 0.2; }
          
          /* Propagation douce au survol global inspirée de image_85bdbb.png */
          .group:hover .main-contour { opacity: 0.4; stroke-width: 1.5; }
          .group:hover .eco-line { opacity: 0.4; stroke-dasharray: 0; }
          
          /* Activation cascade des icônes et couleurs */
          .group:hover .node-primary { fill: var(--brand-green); opacity: 1; }
          .group:hover .node-secondary { fill: var(--brand-dark); opacity: 1; }
          .group:hover .node-accent { fill: var(--brand-gold); opacity: 1; }
          
          /* Micro-animations de rotation et flottaison */
          @keyframes svgRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes svgPulse { 0%, 100% { r: 4; opacity: 0.4; } 50% { r: 7; opacity: 0.8; } }
          
          .anim-spin-node { transform-origin: center; }
          .group:hover .anim-spin-node { animation: svgRotate 12s linear infinite; }
          .anim-pulse-node { animation: svgPulse 3s ease-in-out infinite; }
        `}</style>

        {/* Halo lumineux en arrière-plan au survol */}
        <path
          d="M 200 120 C 110 140, 90 280, 130 380 C 150 430, 130 480, 160 540 C 210 580, 290 570, 310 510 C 330 440, 290 370, 310 280 C 330 190, 290 110, 200 120 Z"
          fill="url(#hoverGlow)"
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        />

        {/* ================= MASQUE & SILHOUETTE DU PIED (CONTOUR TECHNIQUE) ================= */}
        <path
          d="M 200 120 C 110 140, 90 280, 130 380 C 150 430, 130 480, 160 540 C 210 580, 290 570, 310 510 C 330 440, 290 370, 310 280 C 330 190, 290 110, 200 120 Z"
          className="main-contour"
          strokeWidth="1"
        />

        {/* ================= MAILLAGE DE LIGNES DE LIAISON (ÉCO-SYSTEME) ================= */}
        <g>
          {/* Lignes structurelles internes reliant les blocs d'icônes */}
          <path d="M 155 60 L 200 150 L 150 220 L 220 280 L 170 360 L 230 440 L 200 520" className="eco-line" />
          <path d="M 220 50 L 200 150 L 260 210 L 220 280 L 270 370 L 230 440 L 250 510" className="eco-line" />
          <path d="M 275 65 L 260 210 L 150 220 M 220 280 L 280 270 M 170 360 L 270 370" className="eco-line" />
          <path d="M 320 100 L 285 160 L 260 210" className="eco-line" />
          <path d="M 350 145 L 285 160" className="eco-line" />
        </g>

        {/* ================= LES 5 ORTEILS INTERACTIFS (TOP NODES) ================= */}
        {/* Gros Orteil : Énergie Propre (Éolienne / Soleil) */}
        <g transform="translate(155, 60)">
          <circle cx="0" cy="0" r="32" className="eco-node node-primary" />
          {/* Icône Éolienne blanche simplifiée */}
          <line x1="0" y1="18" x2="0" y2="-5" stroke="white" strokeWidth="2" />
          <g className="anim-spin-node" transform="translate(0, -5)">
            <line x1="0" y1="0" x2="0" y2="-16" stroke="white" strokeWidth="1.5" />
            <line x1="0" y1="0" x2="14" y2="8" stroke="white" strokeWidth="1.5" />
            <line x1="0" y1="0" x2="-14" y2="8" stroke="white" strokeWidth="1.5" />
          </g>
        </g>

        {/* Deuxième Orteil : Recyclage Infini */}
        <g transform="translate(220, 50)">
          <circle cx="0" cy="0" r="24" className="eco-node node-secondary" />
          {/* Boucle de recyclage simplifiée */}
          <path d="M -10 -2 C -10 -10, 10 -10, 10 -2 C 10 6, -6 6, -6 2" stroke="white" strokeWidth="2" fill="none" />
          <path d="M -10 0 L -6 4 L -2 0" stroke="white" strokeWidth="2" fill="none" />
        </g>

        {/* Troisième Orteil : Préservation Nature (Feuille) */}
        <g transform="translate(275, 65)">
          <circle cx="0" cy="0" r="20" className="eco-node node-primary" />
          {/* Feuille vectorielle */}
          <path d="M 0 -12 C 8 -12, 10 -2, 0 10 C -10 -2, -8 -12, 0 -12 Z M 0 -12 L 0 10" fill="white" opacity="0.9"/>
        </g>

        {/* Quatrième Orteil : Mobilité Durable */}
        <g transform="translate(320, 100)">
          <circle cx="0" cy="0" r="16" className="eco-node node-accent" />
          {/* Éclair de performance */}
          <path d="M 3 -8 L -5 1 L -1 1 L -3 8 L 5 -1 L 1 -1 Z" fill="var(--brand-dark)" />
        </g>

        {/* Cinquième Orteil : Réseau Connecté */}
        <g transform="translate(350, 145)">
          <circle cx="0" cy="0" r="12" className="eco-node node-secondary" />
          <circle cx="0" cy="0" r="4" fill="white" />
        </g>


        {/* ================= CORPS DE L'EMPREINTE (GRILLE D'ICÔNES INTERNES) ================= */}
        
        {/* Zone Supérieure : Bloc Panneaux Solaires */}
        <g transform="translate(200, 150)">
          <rect x="-24" y="-16" width="48" height="32" rx="2" className="eco-node node-secondary" />
          {/* Grille interne de panneau solaire */}
          <line x1="-24" y1="0" x2="24" y2="0" stroke="white" strokeWidth="1" opacity="0.6" />
          <line x1="-12" y1="-16" x2="-12" y2="16" stroke="white" strokeWidth="1" opacity="0.6" />
          <line x1="12" y1="-16" x2="12" y2="16" stroke="white" strokeWidth="1" opacity="0.6" />
        </g>

        <g transform="translate(140, 165)">
          <circle cx="0" cy="0" r="8" className="eco-node node-primary" />
        </g>
        <g transform="translate(265, 155)">
          <circle cx="0" cy="0" r="10" className="eco-node node-accent" />
        </g>

        {/* Centre Supérieur : L'Écosystème Industriel Urbain */}
        <g transform="translate(150, 220)">
          <circle cx="0" cy="0" r="22" className="eco-node node-primary" />
          {/* Icône de maison/bâtiment vert */}
          <path d="M -10 4 L -10 12 L 10 12 L 10 4 L 0 -6 Z" fill="white" />
          <rect x="-3" y="4" width="6" height="8" fill="var(--brand-green)" />
        </g>

        <g transform="translate(260, 210)">
          <circle cx="0" cy="0" r="26" className="eco-node node-secondary" />
          {/* Symbole d'arbre stylisé */}
          <line x1="0" y1="14" x2="0" y2="-4" stroke="white" strokeWidth="2" />
          <circle cx="0" cy="-4" r="10" fill="white" opacity="0.9" />
          <circle cx="-6" cy="2" r="7" fill="white" opacity="0.9" />
          <circle cx="6" cy="2" r="7" fill="white" opacity="0.9" />
        </g>

        {/* Voûte Plantaire : Hub Central & Traçabilité (Data & Flow) */}
        <g transform="translate(220, 280)">
          <circle cx="0" cy="0" r="28" className="eco-node node-accent" />
          {/* Graphique de performance RSE */}
          <rect x="-12" y="-4" width="6" height="16" fill="var(--brand-dark)" />
          <rect x="-2" y="-12" width="6" height="24" fill="var(--brand-dark)" />
          <rect x="8" y="2" width="6" height="10" fill="var(--brand-dark)" />
        </g>

        <g transform="translate(145, 295)">
          <circle cx="0" cy="0" r="14" className="eco-node node-primary" />
          <path d="M -6 0 L 6 0 M 0 -6 L 0 6" stroke="white" strokeWidth="2" />
        </g>
        
        <g transform="translate(285, 285)">
          <circle cx="0" cy="0" r="12" className="eco-node node-secondary" />
        </g>

        {/* Zone Inférieure Centrale : Éco-Logistique (Flotte propre) */}
        <g transform="translate(170, 370)">
          <rect x="-26" y="-16" width="52" height="32" rx="16" className="eco-node node-secondary" />
          {/* Silhouette épurée de véhicule électrique */}
          <path d="M -14 4 L -12 -4 L 8 -4 L 14 4 Z" fill="white" />
          <circle cx="-7" cy="6" r="4" fill="var(--brand-dark)" />
          <circle cx="7" cy="6" r="4" fill="var(--brand-dark)" />
        </g>

        <g transform="translate(260, 375)">
          <circle cx="0" cy="0" r="20" className="eco-node node-primary" />
          {/* Goutte d'eau/fluide pure h2o */}
          <path d="M 0 -10 C 6 -4, 8 2, 0 10 C -8 2, -6 -4, 0 -10 Z" fill="white" />
        </g>

        {/* ================= LE TALON : ANCRAGE PLANÉTAIRE GLOBAL ================= */}
        <g transform="translate(210, 470)">
          <circle cx="0" cy="0" r="42" className="eco-node node-primary" />
          {/* Globe Terrestre simplifié (Inspiré de la base de image_85bdbb.png) */}
          <circle cx="0" cy="0" r="36" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
          {/* Tracés de continents vectoriels minimalistes */}
          <path d="M -20 -10 C -15 -25, -5 -20, 0 -25 C 10 -20, 20 -25, 25 -10 C 20 5, 25 15, 10 25 C -5 20, -10 25, -22 15 Z" fill="white" opacity="0.25" />
          <path d="M -10 -5 C -5 -10, 5 -8, 8 -2 C 12 4, 2 12, -4 8 C -10 6, -15 2, -10 -5 Z" fill="white" />
          <path d="M 12 -12 C 15 -15, 22 -10, 20 -5 C 15 -2, 10 -5, 12 -12 Z" fill="white" />
        </g>

        <g transform="translate(145, 475)">
          <circle cx="0" cy="0" r="10" className="eco-node node-secondary" />
        </g>
        <g transform="translate(275, 485)">
          <circle cx="0" cy="0" r="12" className="eco-node node-accent" />
        </g>

        {/* Petits nœuds technologiques flottants (Effet de scintillement constant) */}
        <circle cx="115" cy="250" r="5" fill="var(--brand-green)" className="anim-pulse-node" />
        <circle cx="285" cy="415" r="4" fill="var(--brand-gold)" className="anim-pulse-node" style={{ animationDelay: "1s" }} />
        <circle cx="215" cy="100" r="4.5" fill="var(--brand-green)" className="anim-pulse-node" style={{ animationDelay: "1.5s" }} />
      </svg>
    </div>
  );
}