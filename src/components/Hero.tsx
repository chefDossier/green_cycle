"use client";

import Link from "next/link";
import { ArrowRight, Users, ShieldAlert, Leaf, Layers, Building2 } from "lucide-react";

export default function Hero() {
  const impacts = [
    { text: "Reducing plastic pollution", icon: ShieldAlert },
    { text: "Creating green jobs for youth and women", icon: Users },
    { text: "Promoting climate resilience", icon: Leaf },
    { text: "Supporting sustainable cities and communities", icon: Building2 },
    { text: "Advancing circular economy solutions across Cameroon", icon: Layers },
  ];

  return (
    <section className="relative overflow-hidden bg-brand-bgLight py-20 lg:py-32 border-b border-brand-green/5">
      {/* Lignes de structure géométriques en arrière-plan */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, #0A602F 1px, transparent 1px), linear-gradient(to bottom, #0A602F 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Texte principal et CTAs (Col 7) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-green/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-brand-green uppercase mb-6 w-fit">
              <span className="flex h-2 w-2 rounded-full bg-brand-lightGreen animate-pulse" />
              GreenCycle Cameroon Ltd
            </div>
            
            <h1 className="font-sans text-4xl font-extrabold tracking-tight text-brand-dark sm:text-5xl lg:text-6xl leading-[1.15]">
              Transforming Waste <br />
              <span className="bg-gradient-to-r from-brand-green to-brand-lightGreen bg-clip-text text-transparent">
                Into Opportunity
              </span>
            </h1>

            <p className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-brand-dark/80 max-w-xl">
              Building a Cleaner, Greener, and More Sustainable Cameroon Through Innovation and Circular Economy Solutions.
            </p>
            
            <p className="mt-4 font-sans text-sm sm:text-base leading-relaxed text-brand-dark/60 max-w-xl">
              GreenCycle Cameroon Ltd is a climate-focused environmental company dedicated to reducing pollution, creating green jobs, and transforming waste into valuable products. Through innovative recycling, waste recovery, and circular economy solutions, we help communities, businesses, and municipalities turn environmental challenges into economic opportunities.
            </p>

            {/* Actions Buttons - Épurés et géométriques */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:items-center">
              <Link
                href="investors"
                className="group flex items-center justify-center gap-2 border border-brand-green bg-brand-green px-6 py-3.5 font-sans text-sm font-semibold text-background transition-all duration-300 hover:bg-brand-dark hover:border-brand-dark"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              
              <Link
                href="investors"
                className="flex items-center justify-center gap-2 border border-brand-dark/10 bg-transparent px-6 py-3.5 font-sans text-sm font-semibold text-brand-dark transition-all duration-300 hover:border-brand-green hover:text-brand-green"
              >
                Invest in GreenCycle
              </Link>
              
              <Link
                href="services"
                className="flex items-center justify-center gap-2 border border-brand-dark/10 bg-transparent px-6 py-3.5 font-sans text-sm font-semibold text-brand-dark transition-all duration-300 hover:border-brand-green hover:text-brand-green"
              >
                Request Our Services
              </Link>
            </div>
          </div>

          {/* Liste d'Impact - Grille Asymétrique Moderne (Col 5) */}
          <div className="lg:col-span-5 lg:mt-0">
            <div className="border border-brand-green/10 bg-background/50 backdrop-blur-sm p-8 sm:p-10 space-y-6 relative">
              <div className="absolute top-0 left-0 w-16 h-[1px] bg-brand-gold" />
              <div className="absolute top-0 left-0 w-[1px] h-16 bg-brand-gold" />
              
              <h2 className="font-sans text-lg font-bold tracking-tight text-brand-dark uppercase border-b border-brand-green/5 pb-4">
                Our Core Impact
              </h2>
              
              <div className="space-y-4">
                {impacts.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div 
                      key={index} 
                      className="group flex items-start gap-4 p-2 transition-colors duration-300 hover:bg-brand-green/5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-green/10 bg-brand-green/5">
                        <IconComponent className="h-5 w-5 icon-soft-propagate" />
                      </div>
                      <p className="font-sans text-sm font-medium text-brand-dark/90 leading-snug pt-2">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}