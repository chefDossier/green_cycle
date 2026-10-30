"use client";

import Image from "next/image";
import { Target, Eye, Compass, ShieldCheck, Zap, Award, Users, HeartHandshake, Sparkles } from "lucide-react";
 // Assurez-vous que le chemin d'import est correct

export default function AboutUs() {
  const coreValues = [
    { name: "Sustainability", icon: Compass },
    { name: "Innovation", icon: Zap },
    { name: "Integrity", icon: ShieldCheck },
    { name: "Environmental Stewardship", icon: Award },
    { name: "Community Impact", icon: Users },
    { name: "Excellence", icon: Sparkles },
    { name: "Collaboration", icon: HeartHandshake },
  ];

  return (
    <section id="about" className="relative bg-background py-24 border-b border-brand-green/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section avec disposition Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 lg:mb-24 items-center">
          <div className="lg:col-span-8">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block mb-3">
              Who We Are
            </span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              Revolutionising Waste Management in Cameroon
            </h2>
            <div className="mt-4 h-[2px] w-20 bg-brand-green" />
            
            <p className="mt-6 font-sans text-base sm:text-lg text-brand-dark/80 leading-relaxed">
              GreenCycle Cameroon Ltd is an environmental sustainability and circular economy company committed to revolutionising waste management in Cameroon.
            </p>
            <p className="mt-4 font-sans text-sm sm:text-base text-brand-dark/60 leading-relaxed">
              We believe that waste is not a problem to be discarded but a resource to be transformed. By integrating technology, innovation, and sustainable business practices, we recover, recycle, and repurpose waste into valuable products.
            </p>
          </div>

          {/* Intégration de waste_managment.png */}
          <div className="hidden lg:flex lg:col-span-4 justify-end h-[300px] w-full relative border border-brand-green/10 overflow-hidden">
            <Image 
              src="/waste_managment.png" 
              alt="Waste Management Operations" 
              fill 
              className="object-cover transition-transform duration-700 hover:scale-105" 
            />
          </div>
        </div>

        {/* Grille Vision & Mission */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 mb-20 lg:mb-28">
          <div className="relative border border-brand-green/10 bg-brand-bgLight p-8 lg:p-12 group transition-colors duration-300 hover:border-brand-green/30">
            <div className="absolute top-0 right-0 w-12 h-[1px] bg-brand-gold" />
            <div className="absolute top-0 right-0 w-[1px] h-12 bg-brand-gold" />
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-green/10 bg-brand-green/5 mb-6">
              <Eye className="h-5 w-5 icon-soft-propagate" />
            </div>
            <h3 className="font-sans text-xl font-bold text-brand-dark tracking-tight">Our Vision</h3>
            <p className="mt-4 font-sans text-sm sm:text-base text-brand-dark/70 leading-relaxed">
              To become the leading circular economy and waste recovery company in Central Africa, transforming waste into valuable resources while building sustainable and climate-resilient communities.
            </p>
          </div>

          <div className="relative border border-brand-green/10 bg-brand-bgLight p-8 lg:p-12 group transition-colors duration-300 hover:border-brand-green/30">
            <div className="absolute top-0 right-0 w-12 h-[1px] bg-brand-gold" />
            <div className="absolute top-0 right-0 w-[1px] h-12 bg-brand-gold" />
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-green/10 bg-brand-green/5 mb-6">
              <Target className="h-5 w-5 icon-soft-propagate" />
            </div>
            <h3 className="font-sans text-xl font-bold text-brand-dark tracking-tight">Our Mission</h3>
            <p className="mt-4 font-sans text-sm sm:text-base text-brand-dark/70 leading-relaxed">
              To deliver innovative and sustainable waste management solutions that reduce environmental pollution, create jobs, promote climate action, and contribute to a cleaner and greener future for all.
            </p>
          </div>
        </div>

        {/* Section Valeurs Fondamentales */}
        <div className="border-t border-brand-green/5 pt-16">
          <div className="mb-12">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block mb-2">Our Foundations</span>
            <h3 className="font-sans text-2xl font-bold text-brand-dark tracking-tight">Our Core Values</h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {coreValues.map((value, index) => {
              const ValueIcon = value.icon;
              return (
                <div key={index} className="group flex items-center gap-4 border border-brand-green/5 bg-background p-5 transition-all duration-300 hover:border-brand-green/20 hover:bg-brand-bgLight">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-green/10 bg-brand-green/5">
                    <ValueIcon className="h-5 w-5 icon-soft-propagate" />
                  </div>
                  <span className="font-sans text-sm font-semibold text-brand-dark tracking-tight">{value.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}