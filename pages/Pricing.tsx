import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X as XIcon, Crown, ChevronDown, ChevronUp } from 'lucide-react';
import { PRICING_PLANS } from '../constants';
import FadeInSection from '../components/FadeInSection';

const Pricing: React.FC = () => {
  const [openAccordionIndex, setOpenAccordionIndex] = useState<number | null>(null);

  const COMPARISON_FEATURES = [
    { name: 'Edited Photos', basic: '20', std: '60', prem: 'Unlimited' },
    { name: 'Locations', basic: '1', std: '2', prem: 'Unlimited' },
    { name: 'Online Gallery', basic: true, std: true, prem: true },
    { name: 'Print Release', basic: true, std: true, prem: true },
    { name: 'Video Highlight', basic: false, std: '1-min', prem: '5-min' },
    { name: 'Drone Coverage', basic: false, std: false, prem: true },
    { name: 'Second Shooter', basic: false, std: 'Add-on', prem: true },
  ];

  const toggleAccordion = (index: number) => {
    setOpenAccordionIndex(openAccordionIndex === index ? null : index);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 animate-fade-in-up">
          <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Investment</span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Packages</h1>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            Transparent pricing designed to give you the best value for your memories.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32 max-w-7xl mx-auto items-center">
          {PRICING_PLANS.map((plan, idx) => (
            <FadeInSection 
              key={plan.id} 
              delay={`${idx * 150}ms`}
              className={`relative flex flex-col p-8 md:p-12 transition-all duration-500 ease-out cursor-default ${
                plan.isPopular 
                  ? 'bg-brand-charcoal border border-brand-gold shadow-[0_0_30px_rgba(212,175,55,0.1)] lg:scale-105 z-10 hover:shadow-[0_0_60px_rgba(212,175,55,0.3)] hover:scale-[1.02] lg:hover:scale-110' 
                  : 'bg-neutral-900/50 border border-neutral-800 hover:bg-neutral-900 hover:border-brand-gold/30 hover:shadow-2xl hover:scale-[1.02]'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-brand-dark font-bold text-[10px] uppercase tracking-[0.2em] px-4 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                  <Crown size={12} /> Most Popular
                </div>
              )}
              
              <h3 className="text-3xl font-serif text-white mb-2">{plan.name}</h3>
              <p className="text-gray-500 text-sm mb-8 uppercase tracking-widest">{plan.duration}</p>
              
              <div className="flex items-baseline gap-1 mb-8 pb-8 border-b border-white/10">
                 <span className="text-5xl font-serif text-white">{plan.price}</span>
              </div>

              <ul className="space-y-5 mb-12 flex-grow">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300 font-light">
                    <Check size={16} className="text-brand-gold shrink-0 mt-0.5" />
                    {feat}
                  </li>
                ))}
              </ul>

              <Link 
                to="/contact" 
                className={`w-full py-4 text-center uppercase tracking-widest text-xs font-bold transition-all duration-300 block ${
                  plan.isPopular 
                    ? 'bg-brand-gold text-brand-dark hover:bg-white hover:shadow-lg' 
                    : 'bg-transparent border border-gray-700 text-white hover:border-brand-gold hover:text-brand-gold hover:bg-brand-gold/5'
                }`}
              >
                Select Package
              </Link>
            </FadeInSection>
          ))}
        </div>

        {/* Feature Comparison Table - Desktop */}
        <FadeInSection className="max-w-5xl mx-auto mb-20 hidden md:block">
          <h3 className="text-2xl font-serif text-white mb-10 text-center">Compare Features</h3>
          <div className="bg-neutral-900/50 p-8 border border-neutral-800 rounded-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="py-6 px-4 text-gray-500 font-normal uppercase tracking-widest text-xs border-b border-neutral-800 w-1/4">Features</th>
                  <th className="py-6 px-4 text-center text-white font-serif text-xl border-b border-neutral-800 w-1/4">Basic</th>
                  <th className="py-6 px-4 text-center text-brand-gold font-serif text-xl border-b border-neutral-800 w-1/4">Standard</th>
                  <th className="py-6 px-4 text-center text-white font-serif text-xl border-b border-neutral-800 w-1/4">Premium</th>
                </tr>
              </thead>
              <tbody className="text-sm text-gray-300">
                {COMPARISON_FEATURES.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 border-b border-neutral-800/50">{row.name}</td>
                    <td className="py-4 px-4 text-center border-b border-neutral-800/50">
                      {typeof row.basic === 'boolean' ? (row.basic ? <Check size={16} className="mx-auto text-brand-gold"/> : <XIcon size={16} className="mx-auto text-gray-700"/>) : row.basic}
                    </td>
                    <td className="py-4 px-4 text-center border-b border-neutral-800/50 text-white">
                      {typeof row.std === 'boolean' ? (row.std ? <Check size={16} className="mx-auto text-brand-gold"/> : <XIcon size={16} className="mx-auto text-gray-700"/>) : row.std}
                    </td>
                    <td className="py-4 px-4 text-center border-b border-neutral-800/50 text-white font-bold">
                       {typeof row.prem === 'boolean' ? (row.prem ? <Check size={16} className="mx-auto text-brand-gold"/> : <XIcon size={16} className="mx-auto text-gray-700"/>) : row.prem}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeInSection>

        {/* Feature Comparison Accordion - Mobile */}
        <FadeInSection className="max-w-xl mx-auto mb-20 md:hidden">
          <h3 className="text-2xl font-serif text-white mb-8 text-center">Compare Features</h3>
          <div className="space-y-4">
            {COMPARISON_FEATURES.map((feature, idx) => (
              <div key={idx} className="border border-neutral-800 bg-neutral-900/30 rounded-sm">
                <button 
                  onClick={() => toggleAccordion(idx)}
                  className={`w-full flex justify-between items-center p-4 text-left transition-colors ${
                    openAccordionIndex === idx ? 'bg-neutral-800 text-white' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span className="font-bold text-sm uppercase tracking-wide">{feature.name}</span>
                  {openAccordionIndex === idx ? <ChevronUp size={16} className="text-brand-gold" /> : <ChevronDown size={16} />}
                </button>
                
                {openAccordionIndex === idx && (
                  <div className="p-4 grid grid-cols-3 gap-2 border-t border-neutral-800 animate-fade-in">
                    {/* Basic */}
                    <div className="text-center p-2 rounded bg-neutral-950/50">
                      <div className="text-[10px] uppercase text-gray-600 mb-2 tracking-wider">Basic</div>
                      <div className="text-gray-300 text-sm flex justify-center">
                        {typeof feature.basic === 'boolean' 
                          ? (feature.basic ? <Check size={16} className="text-brand-gold"/> : <XIcon size={16} className="text-gray-700"/>) 
                          : feature.basic}
                      </div>
                    </div>
                    {/* Standard */}
                    <div className="text-center p-2 rounded bg-brand-gold/5 border border-brand-gold/10">
                      <div className="text-[10px] uppercase text-brand-gold mb-2 tracking-wider font-bold">Standard</div>
                      <div className="text-white text-sm flex justify-center font-medium">
                        {typeof feature.std === 'boolean' 
                          ? (feature.std ? <Check size={16} className="text-brand-gold"/> : <XIcon size={16} className="text-gray-700"/>) 
                          : feature.std}
                      </div>
                    </div>
                    {/* Premium */}
                    <div className="text-center p-2 rounded bg-neutral-800/50">
                      <div className="text-[10px] uppercase text-gray-400 mb-2 tracking-wider">Premium</div>
                      <div className="text-white text-sm flex justify-center font-bold">
                        {typeof feature.prem === 'boolean' 
                          ? (feature.prem ? <Check size={16} className="text-brand-gold"/> : <XIcon size={16} className="text-gray-700"/>) 
                          : feature.prem}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </FadeInSection>

        {/* Add Ons - Horizontal Cards */}
        <FadeInSection className="max-w-5xl mx-auto">
           <h3 className="text-2xl font-serif text-white mb-8 text-center">A La Carte</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               { name: 'Extra Hour', price: '$200/hr' },
               { name: 'Drone Shots', price: '$350' },
               { name: 'Luxury Album', price: '$600+' },
               { name: 'Social Reel', price: '$150' },
             ].map((addon, i) => (
               <div key={i} className="flex flex-col items-center justify-center p-6 border border-neutral-800 bg-neutral-900/30 hover:border-brand-gold/30 transition-colors">
                 <span className="text-gray-300 text-sm uppercase tracking-wider mb-2">{addon.name}</span>
                 <span className="text-brand-gold font-serif text-xl">{addon.price}</span>
               </div>
             ))}
           </div>
        </FadeInSection>

      </div>
    </div>
  );
};

export default Pricing;