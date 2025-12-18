import React from 'react';
import { Camera, Award, MapPin, Feather } from 'lucide-react';
import FadeInSection from '../components/FadeInSection';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-dark overflow-hidden">
      
      {/* Intro Hero */}
      <div className="pt-32 pb-20 container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Side */}
          <div className="lg:w-1/2 relative z-10 animate-fade-in-up">
            <span className="text-brand-gold uppercase tracking-[0.3em] text-sm font-bold mb-6 block">The Photographer</span>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
              Alex Morgan
            </h1>
            <p className="text-xl text-gray-300 font-light leading-relaxed mb-8">
              "Photography is the art of observation. It has little to do with the things you see and everything to do with the way you see them."
            </p>
            <div className="text-gray-400 space-y-6 leading-relaxed text-sm md:text-base text-justify">
              <p>
                My journey began not with a camera, but with a sketchbook. Understanding light, composition, and emotion was my foundation before I ever clicked a shutter. Today, I blend that fine-art background with a documentary approach to capture authentic, unscripted moments.
              </p>
              <p>
                I believe the best photos are the ones that take you back to a specific feeling. The nervous excitement before walking down the aisle, the quiet serenity of a mountain sunrise, or the chaotic joy of a fashion week backstage.
              </p>
            </div>
            
            <div className="mt-12 flex gap-12">
               <div>
                  <span className="block text-4xl font-serif text-brand-gold mb-1">12</span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">Years Active</span>
               </div>
               <div>
                  <span className="block text-4xl font-serif text-brand-gold mb-1">300+</span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">Weddings</span>
               </div>
               <div>
                  <span className="block text-4xl font-serif text-brand-gold mb-1">15</span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">Countries</span>
               </div>
            </div>
          </div>

          {/* Image Side - Overlapping Collage */}
          <div className="lg:w-1/2 relative animate-fade-in-up animation-delay-200">
            <div className="relative z-10">
              <img 
                src="https://picsum.photos/id/338/600/800" 
                alt="Alex Morgan" 
                className="w-[80%] mx-auto shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Background elements */}
            <div className="absolute -top-10 -right-4 w-64 h-64 bg-brand-charcoal z-0 hidden md:block"></div>
            <div className="absolute -bottom-10 -left-4 w-full h-full border border-brand-gold/20 z-20 pointer-events-none"></div>
          </div>
        </div>
      </div>

      {/* Philosophy / Style */}
      <section className="py-24 bg-brand-charcoal">
        <FadeInSection className="container mx-auto px-6 text-center max-w-4xl">
           <Feather className="w-10 h-10 text-brand-gold mx-auto mb-6" />
           <h2 className="text-3xl md:text-4xl font-serif text-white mb-8">My Philosophy</h2>
           <p className="text-gray-300 text-lg leading-loose font-light">
             I strive for timelessness over trends. I edit with true-to-life colors and deep, emotive blacks, ensuring your photos look as classic in fifty years as they do today. My presence is unobtrusive; I guide when necessary but mostly let the magic unfold naturally.
           </p>
        </FadeInSection>
      </section>

      {/* Timeline */}
      <section className="py-24 container mx-auto px-6">
          <FadeInSection className="mb-16 text-center">
            <h2 className="text-3xl font-serif text-white">The Journey</h2>
          </FadeInSection>
          <div className="relative border-l border-brand-gold/30 ml-4 md:ml-1/2 space-y-16">
            {[
              { year: '2018', title: 'The Beginning', desc: 'Left the corporate world to pursue photography full-time.' },
              { year: '2020', title: 'Studio Launch', desc: 'Opened the first daylight studio in Brooklyn.' },
              { year: '2022', title: 'Global Recognition', desc: 'Featured in Vogue and Harper\'s Bazaar.' },
              { year: '2024', title: 'Education', desc: 'Launched mentorship program for aspiring artists.' },
            ].map((item, idx) => (
              <FadeInSection key={idx} delay={`${idx * 100}ms`} className="relative pl-8 md:pl-0 group">
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-brand-gold rounded-full ring-4 ring-brand-dark transition-transform group-hover:scale-150"></div>
                <div className={`md:flex items-center justify-between ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} w-full`}>
                   <div className="hidden md:block w-5/12"></div> 
                   <div className="md:w-5/12">
                      <span className="text-brand-gold font-bold text-xl block mb-2">{item.year}</span>
                      <h3 className="text-white font-serif text-2xl mb-2 group-hover:text-brand-gold transition-colors">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                   </div>
                </div>
              </FadeInSection>
            ))}
          </div>
      </section>

      {/* Gear Grid - Minimalist */}
      <section className="py-24 bg-neutral-900 border-t border-neutral-800">
         <div className="container mx-auto px-6">
            <FadeInSection className="mb-12">
              <h2 className="text-3xl font-serif text-white flex items-center gap-4">
                <Camera className="text-brand-gold w-6 h-6" /> 
                <span>Tools of the Trade</span>
              </h2>
            </FadeInSection>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               <FadeInSection delay="0ms" className="p-6 bg-brand-dark border border-neutral-800 hover:border-brand-gold/50 transition-colors">
                 <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4">Bodies</h4>
                 <ul className="space-y-2 text-gray-400 text-sm">
                   <li>Canon R5</li>
                   <li>Leica Q2</li>
                   <li>Contax T2 (Film)</li>
                 </ul>
               </FadeInSection>
               <FadeInSection delay="100ms" className="p-6 bg-brand-dark border border-neutral-800 hover:border-brand-gold/50 transition-colors">
                 <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4">Lenses</h4>
                 <ul className="space-y-2 text-gray-400 text-sm">
                   <li>50mm f/1.2</li>
                   <li>85mm f/1.2</li>
                   <li>35mm f/1.4</li>
                 </ul>
               </FadeInSection>
               <FadeInSection delay="200ms" className="p-6 bg-brand-dark border border-neutral-800 hover:border-brand-gold/50 transition-colors">
                 <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4">Lighting</h4>
                 <ul className="space-y-2 text-gray-400 text-sm">
                   <li>Profoto B10</li>
                   <li>Aputure 300d</li>
                   <li>Natural Light</li>
                 </ul>
               </FadeInSection>
               <FadeInSection delay="300ms" className="p-6 bg-brand-dark border border-neutral-800 hover:border-brand-gold/50 transition-colors">
                 <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4">Editing</h4>
                 <ul className="space-y-2 text-gray-400 text-sm">
                   <li>Capture One</li>
                   <li>Lightroom</li>
                   <li>DaVinci Resolve</li>
                 </ul>
               </FadeInSection>
            </div>
         </div>
      </section>

    </div>
  );
};

export default About;