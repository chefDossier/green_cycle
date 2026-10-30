"use client";

import Image from "next/image";
import { 
  Globe, 
  Users2, 
  TrendingUp, 
  CheckCircle,
  PlayCircle,
  Quote
} from "lucide-react";

export default function Impact() {
  const impactCategories = [
    {
      title: "Environmental Impact",
      icon: Globe,
      points: [
        "Reduced plastic pollution",
        "Increased recycling rates",
        "Improved waste recovery",
        "Reduced greenhouse gas emissions",
        "Cleaner communities and ecosystems"
      ]
    },
    {
      title: "Social Impact",
      icon: Users2,
      points: [
        "Green job creation",
        "Youth empowerment",
        "Women's economic inclusion",
        "Community engagement and education",
        "Improved public health outcomes"
      ]
    },
    {
      title: "Economic Impact",
      icon: TrendingUp,
      points: [
        "New market opportunities",
        "Support for local industries",
        "Sustainable livelihoods",
        "Circular economy growth"
      ]
    }
  ];

  const sdgs = [
    { id: "SDG 1", name: "No Poverty" },
    { id: "SDG 8", name: "Decent Work & Economic Growth" },
    { id: "SDG 9", name: "Industry, Innovation & Infrastructure" },
    { id: "SDG 11", name: "Sustainable Cities & Communities" },
    { id: "SDG 12", name: "Responsible Consumption & Production" },
    { id: "SDG 13", name: "Climate Action" },
    { id: "SDG 15", name: "Life on Land" }
  ];

  return (
    <section id="impact" className="relative bg-background py-24 border-b border-brand-green/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-center">
          <div className="lg:col-span-8">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block mb-3">Our Performance</span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">Creating Lasting Environmental and Social Change</h2>
            <div className="mt-4 h-[2px] w-20 bg-brand-green" />
            <p className="mt-6 font-sans text-base text-brand-dark/70">GreenCycle Cameroon Ltd is committed to delivering measurable environmental, social, and economic impact across communities and local industries.</p>
          </div>
          <div className="hidden lg:flex lg:col-span-4 justify-end h-[300px] w-full relative border border-brand-green/10 overflow-hidden">
            <Image src="/environmental.png" alt="Environmental Impact" fill className="object-cover transition-transform duration-700 hover:scale-105" />
          </div>
        </div>

        {/* SECTION STATISTIQUES D'IMPACT */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {[
            { label: "Households served", val: "2,500+" },
            { label: "Waste collected", val: "500T+" },
            { label: "Jobs created", val: "120+" },
            { label: "Communities impacted", val: "15" }
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 bg-brand-bgLight border border-brand-green/10">
              <div className="text-3xl font-black text-brand-green mb-2">{stat.val}</div>
              <div className="text-xs uppercase font-bold text-brand-dark/60 tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* PROJETS (EN COURS & TERMINÉS) */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div>
            <h3 className="text-xl font-bold mb-6 uppercase tracking-tight">Current Projects</h3>
            <ul className="space-y-4">
              <li className="p-4 border-l-2 border-brand-green bg-brand-green/5">Urban Plastic Collection Pilot</li>
              <li className="p-4 border-l-2 border-brand-green bg-brand-green/5">Circular Economy Schools Program</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6 uppercase tracking-tight">Completed Projects</h3>
            <ul className="space-y-4">
              <li className="p-4 border-l-2 border-brand-dark/20 bg-white">Regional Waste Audit 2025</li>
              <li className="p-4 border-l-2 border-brand-dark/20 bg-white">Community Clean-up Initiative</li>
            </ul>
          </div>
        </div>

        {/* SUCCESS STORIES & TESTIMONIALS */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <div className="bg-brand-dark text-white p-8">
            <h3 className="text-xl font-bold mb-6 text-brand-gold uppercase">Success Stories</h3>
            <p className="text-sm leading-relaxed mb-6">How we transformed local logistics to reduce landfill dependency by 30% in target sectors.</p>
            <button className="flex items-center gap-2 text-brand-green font-bold text-sm underline"><PlayCircle className="h-4 w-4" /> Watch Case Study</button>
          </div>
          <div className="bg-white border border-brand-green/10 p-8">
            <h3 className="text-xl font-bold mb-6 uppercase">Beneficiary Testimonials</h3>
            <div className="space-y-6">
              <Quote className="h-8 w-8 text-brand-green/20" />
              <p className="text-sm text-brand-dark/80 italic">"GreenCycle has completely changed our neighborhood. The green jobs program gave our youth a real future."</p>
              <p className="font-bold text-brand-green text-sm">— Marie T., Community Leader</p>
            </div>
          </div>
        </div>

        {/* Grille Tri-Partite de l'Impact */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8 mb-24">
          {impactCategories.map((category, index) => {
            const CategoryIcon = category.icon;
            return (
              <div key={index} className="group relative border border-brand-green/10 bg-brand-bgLight p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-green/10 bg-brand-green/5 mb-6">
                  <CategoryIcon className="h-5 w-5" />
                </div>
                <h3 className="font-sans text-xl font-bold text-brand-dark mb-6">{category.title}</h3>
                <ul className="space-y-4">
                  {category.points.map((point, pIndex) => (
                    <li key={pIndex} className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                      <span className="text-sm text-brand-dark/80">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Section Alignement ODD */}
        <div className="border-t border-brand-green/5 pt-16">
          <h3 className="font-sans text-2xl font-bold text-brand-dark mb-12">United Nations Sustainable Development Goals</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {sdgs.map((sdg, index) => (
              <div key={index} className="border border-brand-green/5 p-4 text-center hover:bg-brand-bgLight transition-colors">
                <span className="text-xs font-bold text-brand-gold block mb-2">{sdg.id}</span>
                <span className="text-[10px] font-bold text-brand-dark uppercase">{sdg.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}