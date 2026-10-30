"use client";

import Image from "next/image";
import { 
  Truck, 
  Recycle, 
  Layers, 
  Sprout, 
  Flame, 
  BarChart3, 
  CheckCircle2,
  Leaf,       // Icône pour Environmental Sustainability
  CloudSun   // Icône pour Climate Action
} from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      title: "Waste Collection and Management",
      icon: Truck,
      description: "We provide reliable waste collection and management services for households, businesses, institutions, and communities.",
      bullets: ["Waste collection", "Waste transportation", "Waste sorting", "Waste recovery", "Waste disposal management"]
    },
    {
      title: "Recycling Solutions",
      icon: Recycle,
      description: "We transform recyclable materials into valuable resources that support a circular economy.",
      bullets: ["Plastics transformation", "Paper and cardboard recovery", "Metals extraction", "Glass recycling", "Organic waste diversion"]
    },
    {
      title: "Eco-Friendly Paving Tiles & Materials",
      icon: Layers,
      description: "We convert plastic waste into durable and environmentally friendly paving tiles and construction materials that support sustainable infrastructure development.",
      bullets: ["Highly cost-effective structural alternative", "Engineered for long-term durability", "Environmentally friendly composition", "Drastically reduces urban plastic pollution"]
    },
    {
      title: "Organic Compost Solutions",
      icon: Sprout,
      description: "Our high-yield organic compost improves soil fertility, supports sustainable agriculture, and promotes food security.",
      bullets: ["Improves crop and biological productivity", "Enhances general soil health & structure", "Reduces dependence on chemical fertilisers", "Supports climate-smart agricultural frameworks"]
    },
    {
      title: "Clean Cooking Briquettes",
      icon: Flame,
      description: "We produce sustainable fuel briquettes from organic waste, providing an affordable and environmentally friendly alternative to traditional fuel and charcoal.",
      bullets: ["Fights and reduces active deforestation", "Significantly lower carbon emissions", "Affordable and stable household energy", "Cleaner internal cooking environment solutions"]
    },
    {
      title: "Environmental Consultancy",
      icon: BarChart3,
      description: "We support organisations, municipalities, and institutions in developing sustainable environmental management strategies.",
      bullets: ["Professional waste audits & sustainability assessments", "Targeted environmental awareness campaigns", "Circular economy tactical advisory services", "Corporate sustainability & ESG planning programmes"]
    },
    {
      title: "Environmental Sustainability",
      icon: Leaf,
      description: "We promote long-term ecological balance through responsible resource management and the preservation of natural ecosystems.",
      bullets: ["Resource efficiency strategies", "Biodiversity protection", "Sustainable materials sourcing", "Ecological impact assessments"]
    },
    {
      title: "Climate Action",
      icon: CloudSun,
      description: "We take proactive steps to mitigate climate change impacts through innovative local solutions and carbon reduction efforts.",
      bullets: ["Carbon footprint reduction programs", "Climate resilience strategies", "Renewable energy advocacy", "Community adaptation initiatives"]
    }
  ];

  return (
    <section id="services" className="relative bg-brand-bgLight py-24 border-b border-brand-green/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 lg:mb-20 items-center">
          <div className="lg:col-span-8">
            <span className="font-sans text-xs font-bold tracking-widest text-brand-gold uppercase block mb-3">
              What We Do
            </span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              Our Ecosystem of Circular Solutions
            </h2>
            <div className="mt-4 h-[2px] w-20 bg-brand-green" />
            <p className="mt-6 font-sans text-base text-brand-dark/70 max-w-2xl leading-relaxed">
              From efficient enterprise waste logistics to high-quality upcycled items, we deliver actionable, asset-backed solutions tailored for a greener emerging economy.
            </p>
          </div>

          <div className="hidden lg:block lg:col-span-4 relative h-64 w-full overflow-hidden border border-brand-green/10">
            <Image 
              src="/recycle_image.png" 
              alt="Circular Waste Solutions" 
              fill 
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700" 
            />
          </div>
        </div>

        {/* Grille des Services */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service, index) => {
            const ServiceIcon = service.icon;
            return (
              <div 
                key={index}
                className="group relative flex flex-col justify-between border border-brand-green/10 bg-background p-8 transition-colors duration-300 hover:border-brand-green/30"
              >
                <div className="absolute top-0 left-0 w-8 h-[1px] bg-brand-gold/40 transition-colors duration-300 group-hover:bg-brand-gold" />
                <div className="absolute top-0 left-0 w-[1px] h-8 bg-brand-gold/40 transition-colors duration-300 group-hover:bg-brand-gold" />

                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-green/10 bg-brand-green/5 mb-6 transition-colors duration-300 group-hover:bg-brand-green/10">
                    <ServiceIcon className="h-5 w-5 text-brand-green icon-soft-propagate" />
                  </div>

                  <h3 className="font-sans text-lg font-bold text-brand-dark tracking-tight mb-3 group-hover:text-brand-green transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="font-sans text-sm text-brand-dark/70 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-2.5 border-t border-brand-green/5 pt-5 mt-auto">
                  {service.bullets.map((bullet, bIndex) => (
                    <li key={bIndex} className="flex items-start gap-2.5 text-xs font-medium text-brand-dark/80">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-green shrink-0 mt-0.5" />
                      <span className="leading-normal">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}