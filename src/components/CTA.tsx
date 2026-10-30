"use client";

import { ArrowRight, Briefcase, TrendingUp, ShieldCheck } from "lucide-react";

export default function CTA() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-background py-20 border-t border-brand-green/10 overflow-hidden">
      {/* Ligne de rupture géométrique */}
      <div className="absolute top-0 left-0 w-24 h-[2px] bg-brand-gold" />
      <div className="absolute top-0 left-0 w-[2px] h-24 bg-brand-gold" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="border border-brand-green/10 bg-brand-bgLight p-8 sm:p-12 lg:p-16 relative">
          
          {/* Équerres Or signatures aux angles opposés */}
          <div className="absolute top-0 left-0 w-8 h-[1px] bg-brand-gold" />
          <div className="absolute top-0 left-0 w-[1px] h-8 bg-brand-gold" />
          <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-brand-gold" />
          <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-brand-gold" />

          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block">
              Accelerate the Transition
            </span>
            <h2 className="font-sans text-3xl font-black tracking-tight text-brand-dark sm:text-4xl lg:text-5xl leading-tight">
              Ready to Turn Environmental Challenges Into Economic Opportunities?
            </h2>
            <div className="mx-auto h-[2px] w-20 bg-brand-green my-4" />
            <p className="font-sans text-sm sm:text-base text-brand-dark/70 max-w-2xl mx-auto leading-relaxed">
              Join GreenCycle Cameroon Ltd today. Whether you want to deploy institutional waste management, inject capital into high-impact climate infrastructure, or request sustainable products, let's execute now.
            </p>
          </div>

          {/* Grille des 3 boutons d'actions stratégiques demandés */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-4xl mx-auto">
            
            {/* Action 1 : Partner With Us */}
            <button
              onClick={() => handleScroll("contact")}
              className="group flex flex-col items-center justify-between gap-4 border border-brand-green/10 bg-background p-6 transition-all duration-300 hover:border-brand-green hover:bg-brand-green/[0.02] text-center cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-green/10 bg-brand-bgLight">
                <Briefcase className="h-4 w-4 icon-soft-propagate text-brand-dark group-hover:text-brand-green" />
              </div>
              <div className="space-y-1">
                <span className="font-sans text-sm font-bold text-brand-dark block">Partner With Us</span>
                <span className="font-sans text-[11px] text-brand-dark/50 block">Municipalities & NGOs</span>
              </div>
              <span className="inline-flex items-center gap-1 font-sans text-xs font-bold text-brand-green pt-2">
                Initiate Alliance <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>

            {/* Action 2 : Invest in GreenCycle (Mise en avant Or) */}
            <button
              onClick={() => handleScroll("investors")}
              className="group flex flex-col items-center justify-between gap-4 border-2 border-brand-gold bg-brand-dark p-6 transition-all duration-300 hover:bg-brand-dark/95 text-center cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold/20 bg-background/5">
                <TrendingUp className="h-4 w-4 icon-soft-propagate text-brand-gold" />
              </div>
              <div className="space-y-1">
                <span className="font-sans text-sm font-bold text-background block">Invest in GreenCycle</span>
                <span className="font-sans text-[11px] text-background/50 block">ESG & Climate Funds</span>
              </div>
              <span className="inline-flex items-center gap-1 font-sans text-xs font-bold text-brand-gold pt-2">
                View Opportunities <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>

            {/* Action 3 : Request Our Services */}
            <button
              onClick={() => handleScroll("contact")}
              className="group flex flex-col items-center justify-between gap-4 border border-brand-green/10 bg-background p-6 transition-all duration-300 hover:border-brand-green hover:bg-brand-green/[0.02] text-center cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-green/10 bg-brand-bgLight">
                <ShieldCheck className="h-4 w-4 icon-soft-propagate text-brand-dark group-hover:text-brand-green" />
              </div>
              <div className="space-y-1">
                <span className="font-sans text-sm font-bold text-brand-dark block">Request Our Services</span>
                <span className="font-sans text-[11px] text-brand-dark/50 block">Corporates & Households</span>
              </div>
              <span className="inline-flex items-center gap-1 font-sans text-xs font-bold text-brand-green pt-2">
                Order Solutions <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}