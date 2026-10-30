"use client";

import Image from "next/image";
import { 
  Coins, 
  BarChart, 
  Layers, 
  ShieldCheck, 
  Globe2, 
  Briefcase, 
  Handshake,
  Building2,
  ArrowUpRight
} from "lucide-react";

export default function Investors() {
  const advantages = [
    { title: "Growing market demand", icon: BarChart },
    { title: "Scalable business model", icon: Layers },
    { title: "Multiple revenue streams", icon: Coins },
    { title: "Strong environmental impact", icon: Globe2 },
    { title: "Alignment with ESG standards", icon: ShieldCheck },
    { title: "Significant social benefits", icon: Handshake },
  ];

  const partners = [
    { name: "Investors", type: "Private Equity & Venture" },
    { name: "Development Finance Institutions", type: "DFIs" },
    { name: "Climate Funds", type: "Global Green Grants" },
    { name: "Municipalities", type: "Local Councils & Cities" },
    { name: "NGOs", type: "Environmental Orgs" },
    { name: "Corporate Organisations", type: "CSR Programs" },
    { name: "International Partners", type: "Development Agencies" },
  ];

  return (
    <section id="investors" className="relative bg-brand-bgLight py-24 border-b border-brand-green/5 overflow-hidden">
      <div className="absolute right-0 bottom-0 w-96 h-96 opacity-[0.02] pointer-events-none">
        <div className="w-full h-full border-4 border-brand-green rounded-full transform translate-x-1/2 translate-y-1/2" />
        <div className="w-4/5 h-4/5 border-4 border-brand-gold rounded-full transform translate-x-1/3 translate-y-1/3 absolute top-0 left-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* En-tête avec Image intégrée au même niveau */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
          <div className="lg:col-span-8">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block mb-3">
              Institutional Growth
            </span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              Investing in a Sustainable Future
            </h2>
            <div className="mt-4 h-[2px] w-20 bg-brand-green" />
            <p className="mt-6 font-sans text-base text-brand-dark/70 max-w-2xl">
              GreenCycle Cameroon Ltd offers a unique opportunity to invest in a high-impact business that seamlessly combines environmental sustainability, economic development, and climate action.
            </p>
          </div>
          
          {/* Image alignée avec l'intro */}
          <div className="hidden lg:block lg:col-span-4 relative h-64 w-full border border-brand-green/10 overflow-hidden">
             <Image 
               src="/sustainable.png" 
               alt="Sustainable Future" 
               fill 
               className="object-cover"
             />
          </div>
        </div>

        {/* Section Avantages et Partenaires */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <h3 className="font-sans text-lg font-bold text-brand-dark tracking-tight uppercase mb-8 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-brand-green" />
              Why Partner With Us?
            </h3>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {advantages.map((adv, index) => {
                const AdvIcon = adv.icon;
                return (
                  <div key={index} className="group flex items-center gap-4 border border-brand-green/10 bg-background p-5 transition-all duration-300 hover:border-brand-green/30">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-green/10 bg-brand-green/5">
                      <AdvIcon className="h-5 w-5 icon-soft-propagate" />
                    </div>
                    <span className="font-sans text-sm font-semibold text-brand-dark/95 tracking-tight">
                      {adv.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border border-brand-green/10 bg-background p-8 sm:p-10">
              <div className="absolute top-0 right-0 w-12 h-[1px] bg-brand-gold" />
              <div className="absolute top-0 right-0 w-[1px] h-12 bg-brand-gold" />

              <h3 className="font-sans text-lg font-bold text-brand-dark tracking-tight uppercase mb-6 flex items-center gap-2 border-b border-brand-green/5 pb-4">
                <Building2 className="h-4 w-4 text-brand-gold" />
                Target Ecosystem
              </h3>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {partners.map((partner, index) => (
                  <div key={index} className="group flex items-center justify-between border-b border-brand-green/5 py-3 transition-colors duration-300 hover:bg-brand-green/5 px-2">
                    <div className="flex flex-col">
                      <span className="font-sans text-sm font-bold text-brand-dark group-hover:text-brand-green transition-colors duration-300">
                        {partner.name}
                      </span>
                      <span className="font-sans text-[11px] font-medium text-brand-dark/50 uppercase tracking-wider mt-0.5">
                        {partner.type}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-brand-dark/30 transition-all duration-300 group-hover:text-brand-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}