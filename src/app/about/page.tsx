"use client";

import { Eye, Target, Shield, Lightbulb, CheckCircle2, Award, Users, Heart, ArrowRight, Zap, Download } from "lucide-react";
import { FaLinkedin } from "react-icons/fa"; // Import depuis react-icons

export default function AboutPage() {
  const coreValues = [
    { title: "Sustainability", desc: "Every operational process is designed to protect ecosystems and guarantee resources for generations to come.", icon: Shield },
    { title: "Innovation", desc: "We deploy technology and inventive engineering to transform complex waste into industrial assets.", icon: Lightbulb },
    { title: "Integrity", desc: "Complete transparency in our ESG tracking, local supply chains, and institutional partnerships.", icon: CheckCircle2 },
    { title: "Environmental Stewardship", desc: "We act as active guardians of Cameroon's ecosystems, reducing burdens on landfill infrastructures.", icon: Award },
    { title: "Community Impact", desc: "Direct value injection through structured green jobs, empowering local youth and women.", icon: Users },
    { title: "Excellence", desc: "Strict execution standards in waste sorting, logistics, and high-yield end-product manufacturing.", icon: Heart },
    { title: "Collaboration", desc: "Building unbreakable synergies with municipalities, corporate entities, and global climate funds.", icon: Users }
  ];

  const leadership = [
    { name: "Eddy Manka", role: "Chief Executive Officer", bio: "Visionary leader with 10+ years in sustainable infrastructure and circular economy strategy." },
    { name: "Nom du Directeur", role: "Operations Director", bio: "Expert in logistics and waste-to-resource engineering with a focus on CEMAC regional standards." }
  ];

  return (
    <div className="relative bg-brand-bgLight pt-32 pb-24 overflow-hidden">
      
      <style jsx global>{`
        @keyframes floatPlastic { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-4px) rotate(1deg); } }
        @keyframes floatPlasticReverse { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-3px) rotate(-1.5deg); } }
        @keyframes breatheEquipment { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.02); } }
        @keyframes blinkEye { 0%, 90%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
        @keyframes rotateRecycle { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .anim-plastic-1 { animation: floatPlastic 4s ease-in-out infinite; transform-origin: center; }
        .anim-plastic-2 { animation: floatPlasticReverse 3.5s ease-in-out infinite; transform-origin: center; }
        .anim-plastic-3 { animation: floatPlastic 4.5s ease-in-out infinite; transform-origin: center; }
        .anim-breathe-left { animation: breatheEquipment 5s ease-in-out infinite; transform-origin: bottom left; }
        .anim-breathe-right { animation: breatheEquipment 6s ease-in-out infinite; transform-origin: bottom right; }
        .anim-eye { animation: blinkEye 4s infinite; transform-origin: 217px 217px; }
        .group:hover .anim-logo-recycle { animation: rotateRecycle 12s linear infinite; }
        .anim-logo-recycle { transform-origin: 43px 38px; transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* SECTION MANIFESTE / WHO WE ARE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center mb-12">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block">Corporate Profile</span>
            <h1 className="font-sans text-4xl font-black tracking-tight text-brand-dark sm:text-5xl lg:text-6xl leading-none">Who We Are</h1>
            <div className="h-[2px] w-20 bg-brand-green" />
            
            {/* DOWNLOAD BLOCK */}
            <a 
              href="/downloads/company-profile.pdf" 
              download="GreenCycle_Company_Profile.pdf" // L'attribut 'download' force le navigateur à proposer l'enregistrement
              target="_blank" 
              rel="noopener noreferrer" // Bonne pratique de sécurité pour les liens externes
              className="group inline-flex items-center gap-3 bg-brand-green text-white px-6 py-3 rounded-sm hover:bg-brand-dark transition-all duration-300 shadow-lg shadow-brand-green/10"
            >
              <Download className="h-4 w-4" />
              <span className="font-bold text-sm uppercase tracking-wider">Download Company Profile</span>
            </a>

            <div className="font-sans text-sm sm:text-base text-brand-dark/80 space-y-5 leading-relaxed pt-2">
              <p className="font-bold text-brand-green text-lg sm:text-xl leading-snug">GreenCycle Cameroon Ltd is an environmental sustainability and circular economy company committed to revolutionising waste management in Cameroon.</p>
              <p>We believe that waste is not a problem to be discarded but a resource to be transformed. By integrating technology, field innovation, and sustainable business practices, we recover, recycle, and repurpose waste into valuable products that contribute to economic growth while protecting the environment.</p>
            </div>
          </div>

          <div className="lg:col-span-5 relative p-4 bg-background border border-brand-green/10 flex flex-col items-center justify-center min-h-[440px] group overflow-hidden">
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-brand-gold" /><div className="absolute top-0 left-0 w-[1px] h-8 bg-brand-gold" />
            <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-brand-gold" /><div className="absolute bottom-0 right-0 w-[1px] h-8 bg-brand-gold" />
            <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#0A602F_1px,transparent_1px)] [background-size:16px_16px]" />
            <svg viewBox="0 0 500 550" className="w-full max-w-[380px] h-auto relative z-10 transition-all duration-500 group-hover:scale-[1.01]" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="250" cy="260" r="190" fill="var(--brand-bgLight)" className="opacity-40 group-hover:fill-brand-green/5 transition-colors duration-500" />
              <circle cx="250" cy="260" r="189" stroke="var(--brand-green)" strokeWidth="1" strokeDasharray="6 8" className="opacity-20" />
              <path d="M 200 160 C 180 130, 160 150, 150 170 C 135 160, 120 180, 130 200 C 115 210, 120 235, 135 245 C 130 260, 150 275, 170 270 C 185 285, 215 285, 230 275 C 245 285, 275 280, 280 260 C 295 250, 300 220, 285 200 C 295 180, 285 150, 265 145 C 260 120, 220 120, 200 160 Z" fill="var(--brand-dark)" />
              <path d="M 195 220 C 195 220, 210 255, 235 255 C 255 255, 265 235, 265 210 Z" fill="#E0AC9D" className="opacity-90" />
              <path d="M 215 250 C 220 265, 225 280, 210 285 L 240 285 L 245 252 Z" fill="#D09C8D" />
              <path d="M 210 215 C 215 220, 225 220, 225 215" stroke="var(--brand-dark)" strokeWidth="2.5" strokeLinecap="round" className="anim-eye" />
              <path d="M 215 232 C 222 242, 235 238, 238 230" stroke="var(--brand-dark)" strokeWidth="3" strokeLinecap="round" fill="white" />
              <path d="M 155 285 C 140 310, 130 360, 140 440 L 290 440 C 295 380, 290 320, 265 285 Z" fill="#B0C4DE" />
              <path d="M 190 285 L 240 285 L 235 340 L 185 320 Z" fill="white" />
              <path d="M 190 285 L 165 320 L 195 330 Z" fill="#9CB0CA" />
              <path d="M 240 285 L 260 320 L 230 332 Z" fill="#9CB0CA" />
              <path d="M 155 310 C 120 330, 110 380, 135 400 L 160 380 C 145 370, 145 340, 165 325 Z" fill="#E0AC9D" />
              <rect x="150" y="340" width="160" height="90" rx="8" fill="white" fillOpacity="0.15" stroke="var(--brand-green)" strokeWidth="2" />
              <rect x="145" y="335" width="170" height="10" rx="3" fill="var(--brand-bgLight)" stroke="var(--brand-green)" strokeWidth="1.5" />
              <path d="M 170 410 L 195 365 L 210 372 L 185 418 Z" fill="#87CEEB" fillOpacity="0.7" stroke="var(--brand-green)" strokeWidth="1" className="anim-plastic-1" />
              <path d="M 220 415 L 200 360 L 215 355 L 235 410 Z" fill="#4682B4" fillOpacity="0.6" stroke="var(--brand-green)" strokeWidth="1" className="anim-plastic-2" />
              <path d="M 230 395 L 275 385 L 280 400 L 235 410 Z" fill="#87CEEB" fillOpacity="0.8" stroke="var(--brand-green)" strokeWidth="1" className="anim-plastic-3" />
              <g transform="translate(210, 375) scale(0.4)" stroke="white" strokeWidth="3" fill="none" className="opacity-90">
                <path d="M 25 5 L 45 40 L 5 40 Z" />
                <path d="M 15 20 L 35 20" strokeLinecap="round" />
              </g>
              <path d="M 265 310 C 290 315, 320 310, 330 340 C 315 360, 290 370, 275 350 Z" fill="#E0AC9D" />
              <g className="transition-transform duration-500 group-hover:translate-y-[-1px]">
                <path d="M 180 430 L 370 430 L 350 540 L 200 540 Z" fill="var(--brand-green)" />
                <path d="M 175 420 L 260 420 C 265 428, 285 428, 290 420 L 375 420 L 370 430 L 180 430 Z" fill="var(--brand-lightGreen)" />
                <g transform="translate(245, 455) scale(0.9)">
                  <g className="anim-logo-recycle" fill="none" stroke="var(--brand-lightGold)" strokeWidth="4.5" strokeLinecap="square">
                    <path d="M 30 10 L 55 10 L 42 32 Z" fill="var(--brand-gold)" />
                    <path d="M 15 45 L 30 15 L 45 45" />
                    <path d="M 50 45 L 38 65 L 62 65 Z" fill="var(--brand-gold)" />
                    <path d="M 45 25 L 55 50 L 25 50" />
                    <path d="M 10 32 L 20 52 L -2 45 Z" fill="var(--brand-gold)" />
                    <path d="M 25 15 L 10 35 L 40 35" />
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>

        {/* SECTION LEADERSHIP */}
        <div className="mb-24">
          <h2 className="font-sans text-2xl font-black text-brand-dark uppercase mb-12 tracking-tight">Leadership Team</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {leadership.map((member, i) => (
              <div key={i} className="border border-brand-green/10 bg-white p-8 hover:border-brand-green/30 transition-all">
                <div className="h-12 w-12 bg-brand-bgLight border border-brand-green/20 flex items-center justify-center mb-6">
                  <Users className="h-6 w-6 text-brand-green" />
                </div>
                <h4 className="text-xl font-bold text-brand-dark">{member.name}</h4>
                <p className="text-brand-green font-medium text-sm uppercase tracking-wider mb-4">{member.role}</p>
                <p className="text-sm text-brand-dark/60 leading-relaxed mb-4">{member.bio}</p>
                {/* Utilisation de l'icône correcte ici */}
                <FaLinkedin className="h-4 w-4 text-brand-dark/30 hover:text-brand-green cursor-pointer" />
              </div>
            ))}
          </div>
        </div>

        {/* SECTION STRATEGIQUE */}
        <div className="mb-24 p-8 sm:p-12 border border-brand-green/10 bg-white">
          <h2 className="font-sans text-2xl font-black text-brand-dark uppercase mb-8 tracking-tight">Our Strategic Approach</h2>
          <div className="grid md:grid-cols-3 gap-8">
             {[
               { title: "Infrastructure", desc: "Developing scalable, tech-driven waste recovery facilities across the CEMAC zone." },
               { title: "Circular Economy", desc: "Closing the loop by transforming industrial waste into high-demand raw materials." },
               { title: "Climate Action", desc: "Auditing energy efficiency to meet rigorous local and global environmental standards." }
             ].map((item, idx) => (
               <div key={idx} className="flex items-start gap-4">
                 <div className="h-10 w-10 flex items-center justify-center bg-brand-green/5 border border-brand-green/10">
                   <Zap className="h-5 w-5 text-brand-green" />
                 </div>
                 <div>
                   <h4 className="font-bold text-brand-dark mb-1">{item.title}</h4>
                   <p className="text-sm text-brand-dark/60 leading-relaxed">{item.desc}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>

        {/* BLOCS VISION & MISSION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-24">
          <div className="relative border border-brand-green/20 bg-brand-dark p-8 sm:p-12 text-background">
            <h2 className="font-sans text-2xl font-black tracking-tight uppercase text-brand-gold mb-4">Our Vision</h2>
            <p className="font-sans text-sm sm:text-base text-background/80 leading-relaxed">To become the leading circular economy and waste recovery company in Central Africa, transforming waste into valuable resources while building sustainable and climate-resilient communities.</p>
          </div>
          <div className="relative border border-brand-green/20 bg-background p-8 sm:p-12 text-brand-dark">
            <h2 className="font-sans text-2xl font-black tracking-tight uppercase text-brand-green mb-4">Our Mission</h2>
            <p className="font-sans text-sm sm:text-base text-brand-dark/70 leading-relaxed">To deliver innovative and sustainable waste management solutions that reduce environmental pollution, create jobs, promote climate action, and contribute to a cleaner and greener future for all.</p>
          </div>
        </div>

        {/* SECTION VALEURS */}
        <div className="pt-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-sans text-2xl font-extrabold text-brand-dark tracking-tight uppercase sm:text-3xl">Our Core Values</h2>
            <div className="mt-3 h-[2px] w-12 bg-brand-green" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, idx) => {
              const ValueIcon = value.icon;
              return (
                <div key={idx} className="group relative border border-brand-green/10 bg-background p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-green/10 bg-brand-bgLight mb-4 group-hover:bg-brand-green/5 transition-colors">
                    <ValueIcon className="h-4 w-4 text-brand-green" />
                  </div>
                  <h3 className="font-sans text-base font-bold text-brand-dark mb-2">{value.title}</h3>
                  <p className="font-sans text-xs sm:text-sm text-brand-dark/60 leading-relaxed">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}