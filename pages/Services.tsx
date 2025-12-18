import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Heart, Box, Film, Check, ArrowRight } from 'lucide-react';
import { SERVICES } from '../constants';
import FadeInSection from '../components/FadeInSection';

const Services: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/id/1059/1920/800" 
            className="w-full h-full object-cover opacity-40"
            alt="Services Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-dark"></div>
        </div>
        <div className="relative z-10 text-center px-6 mt-20">
          <span className="text-brand-gold uppercase tracking-[0.3em] text-sm block mb-4 animate-fade-in-up">What We Do</span>
          <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 animate-fade-in-up animation-delay-200">Services</h1>
        </div>
      </section>

      {/* Editorial Service List */}
      <section className="pb-32 container mx-auto px-6">
        <div className="flex flex-col gap-32">
          {SERVICES.map((service, index) => (
            <div key={service.id} className={`flex flex-col md:flex-row items-center gap-12 lg:gap-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Content */}
              <FadeInSection className="flex-1 space-y-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-6xl font-serif text-neutral-800 font-bold">0{index + 1}</span>
                  <div className="h-[1px] bg-brand-gold w-20"></div>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">{service.title}</h2>
                <p className="text-gray-400 text-lg font-light leading-relaxed">
                  {service.description} We bring a cinematic approach to every session, ensuring that lighting, composition, and emotion align perfectly.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-t border-b border-neutral-800">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 bg-brand-gold rounded-full"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-serif text-brand-gold italic">{service.price}</span>
                  <Link to="/contact" className="group flex items-center gap-2 text-white uppercase tracking-widest text-xs font-bold hover:text-brand-gold transition-colors">
                    Book This Service <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1"/>
                  </Link>
                </div>
              </FadeInSection>

              {/* Image Card */}
              <FadeInSection delay="200ms" className="flex-1 w-full">
                <div className="relative h-[500px] w-full group overflow-hidden">
                   {/* Decorative border frame */}
                   <div className={`absolute top-0 bottom-0 w-full border border-brand-gold/30 transition-all duration-500 group-hover:scale-95 z-20 ${index % 2 === 0 ? 'left-4' : 'right-4'}`}></div>
                   <img 
                     src={`https://picsum.photos/seed/${service.id + 50}/800/1000`} 
                     alt={service.title}
                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[30%] group-hover:grayscale-0"
                   />
                </div>
              </FadeInSection>
            </div>
          ))}

          {/* Additional Videography Section (Custom) */}
          <div className={`flex flex-col md:flex-row items-center gap-12 lg:gap-24 md:flex-row-reverse`}>
              <FadeInSection className="flex-1 space-y-8">
                 <div className="flex items-center gap-4 mb-4">
                  <span className="text-6xl font-serif text-neutral-800 font-bold">04</span>
                  <div className="h-[1px] bg-brand-gold w-20"></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">Videography</h2>
                <p className="text-gray-400 text-lg font-light leading-relaxed">
                  Motion tells the story in between the frames. Our videography team creates timeless cinematic films that capture the movement and sound of your special moments.
                </p>
                <div className="flex items-center justify-between mt-8">
                  <span className="text-2xl font-serif text-brand-gold italic">Custom Quote</span>
                  <Link to="/contact" className="group flex items-center gap-2 text-white uppercase tracking-widest text-xs font-bold hover:text-brand-gold transition-colors">
                    Inquire Now <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1"/>
                  </Link>
                </div>
              </FadeInSection>
              <FadeInSection delay="200ms" className="flex-1 w-full">
                <div className="relative h-[500px] w-full group overflow-hidden">
                   <div className="absolute top-0 bottom-0 right-4 w-full border border-brand-gold/30 transition-all duration-500 group-hover:scale-95 z-20"></div>
                   <img 
                     src="https://picsum.photos/id/1015/800/1000" 
                     alt="Videography"
                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[30%] group-hover:grayscale-0"
                   />
                   <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/30">
                       <Film className="text-white w-6 h-6" />
                     </div>
                   </div>
                </div>
              </FadeInSection>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-32 bg-brand-charcoal">
        <div className="container mx-auto px-6">
          <FadeInSection className="text-center mb-20">
             <h2 className="text-4xl font-serif text-white">The Experience</h2>
          </FadeInSection>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Consult', desc: 'We meet over coffee or zoom to discuss your vision.' },
              { num: '02', title: 'Create', desc: 'Guided posing and candid moments during the session.' },
              { num: '03', title: 'Curate', desc: 'Professional editing and color grading of your images.' },
              { num: '04', title: 'Deliver', desc: 'Receive your high-res gallery and printed heirlooms.' }
            ].map((step, i) => (
              <FadeInSection key={i} delay={`${i * 100}ms`} className="group relative p-8 border border-neutral-800 hover:border-brand-gold/30 transition-colors bg-brand-dark">
                <span className="text-6xl font-serif text-neutral-800 group-hover:text-brand-gold/20 transition-colors absolute top-4 right-4 font-bold">{step.num}</span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8 relative z-10">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">{step.desc}</p>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;