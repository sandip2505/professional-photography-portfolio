import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Instagram } from 'lucide-react';
import { FEATURED_CATEGORIES, PORTFOLIO_ITEMS, TESTIMONIALS } from '../constants';
import FadeInSection from '../components/FadeInSection';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/1015/1920/1080" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 via-transparent to-brand-dark"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <p className="text-brand-gold text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-6 opacity-0 animate-fade-in-up animation-delay-200">
            Professional Photography
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white mb-8 tracking-tight opacity-0 animate-fade-in-up animation-delay-400">
            Lumina Lens
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-light tracking-wide max-w-2xl mx-auto mb-12 opacity-0 animate-fade-in-up animation-delay-600 leading-relaxed">
            Capturing the raw emotions and fleeting moments that define your unique story.
          </p>
          <div className="opacity-0 animate-fade-in-up animation-delay-600">
            <Link 
              to="/portfolio" 
              className="group relative inline-flex items-center gap-4 px-8 py-4 bg-transparent border border-white text-white uppercase tracking-widest text-sm font-bold overflow-hidden transition-all hover:border-brand-gold hover:text-brand-dark"
            >
              <span className="absolute inset-0 bg-brand-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></span>
              <span className="relative z-10 group-hover:text-brand-dark">View Portfolio</span>
              <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories - Asymmetrical Grid */}
      <section className="py-24 md:py-32 bg-brand-dark relative z-10">
        <div className="container mx-auto px-6">
          <FadeInSection>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-xl">
                 <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Curated Categories</h2>
                 <p className="text-gray-400 font-light leading-relaxed">
                   Explore our diverse range of photography styles, each tailored to capture specific moments with artistic precision and technical excellence.
                 </p>
              </div>
              <Link to="/portfolio" className="text-brand-gold hover:text-white transition-colors uppercase tracking-widest text-xs font-bold border-b border-brand-gold pb-1">
                View All Categories
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
              {/* Main Featured */}
              <div className="md:col-span-8 relative group overflow-hidden h-80 md:h-full cursor-pointer shadow-lg hover:shadow-[0_30px_60px_rgba(212,175,55,0.2)] hover:-translate-y-2 transition-all duration-700 ease-out rounded-sm border border-neutral-800 hover:border-brand-gold/40">
                <Link to="/portfolio" className="block w-full h-full">
                  <img 
                    src={FEATURED_CATEGORIES[0].img} 
                    alt={FEATURED_CATEGORIES[0].title} 
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100 filter grayscale-[20%] group-hover:grayscale-0" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 transition-all duration-500">
                    <span className="text-brand-gold text-xs uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 block">Featured Collection</span>
                    <h3 className="text-3xl font-serif text-white transform group-hover:-translate-y-2 transition-transform duration-500">{FEATURED_CATEGORIES[0].title}</h3>
                  </div>
                </Link>
              </div>

              {/* Side Grid */}
              <div className="md:col-span-4 grid grid-rows-2 gap-6 h-full">
                 {FEATURED_CATEGORIES.slice(1, 3).map((cat, index) => (
                   <div key={index} className="relative group overflow-hidden cursor-pointer h-80 md:h-full shadow-lg hover:shadow-[0_30px_60px_rgba(212,175,55,0.2)] hover:-translate-y-2 transition-all duration-700 ease-out rounded-sm border border-neutral-800 hover:border-brand-gold/40">
                     <Link to="/portfolio" className="block w-full h-full">
                       <img 
                         src={cat.img} 
                         alt={cat.title} 
                         className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100 filter grayscale-[20%] group-hover:grayscale-0" 
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 transition-all duration-500">
                         <h3 className="text-xl font-serif text-white transform group-hover:-translate-y-1 transition-transform duration-500">{cat.title}</h3>
                       </div>
                     </Link>
                   </div>
                 ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Featured Works - Editorial Style */}
      <section className="py-24 bg-brand-charcoal overflow-hidden">
        <div className="container mx-auto px-6">
          <FadeInSection>
            <div className="text-center mb-20">
              <span className="text-brand-gold text-xs uppercase tracking-[0.2em]">Latest Projects</span>
              <h2 className="text-4xl md:text-6xl font-serif text-white mt-4">Selected Works</h2>
            </div>
          </FadeInSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_ITEMS.slice(0, 6).map((item, idx) => (
              <FadeInSection key={item.id} delay={`${idx * 100}ms`} className={`group block ${idx === 1 || idx === 4 ? 'md:translate-y-12' : ''}`}>
                <Link to="/portfolio">
                  <div className="relative aspect-[4/5] overflow-hidden mb-6">
                    <div className="absolute inset-0 bg-brand-gold/0 group-hover:bg-brand-gold/10 transition-colors z-10 pointer-events-none"></div>
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter grayscale-0 group-hover:grayscale-[20%]"
                    />
                  </div>
                  <div className="text-center">
                    <span className="text-xs text-brand-gold uppercase tracking-widest">{item.category}</span>
                    <h3 className="text-2xl font-serif text-white mt-2 group-hover:text-brand-gold transition-colors">{item.title}</h3>
                  </div>
                </Link>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection className="text-center mt-32">
            <Link to="/portfolio" className="inline-block border-b border-brand-gold text-white pb-1 hover:text-brand-gold transition-colors uppercase tracking-widest text-sm">
              Discover All Works
            </Link>
          </FadeInSection>
        </div>
      </section>

      {/* Testimonials - Elegant Slider */}
      <section className="py-32 bg-brand-dark border-t border-neutral-900">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeInSection>
            <Star className="w-8 h-8 text-brand-gold mx-auto mb-8" fill="currentColor" />
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-16">Kind Words</h2>
          </FadeInSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            {TESTIMONIALS.map((t, idx) => (
              <FadeInSection key={t.id} delay={`${idx * 200}ms`} className="bg-brand-charcoal p-10 relative">
                <span className="absolute top-6 left-6 text-6xl font-serif text-brand-gold/20">"</span>
                <p className="text-gray-300 text-lg italic leading-relaxed mb-8 relative z-10 pt-4">
                  {t.text}
                </p>
                <div className="flex items-center gap-4">
                  <img src={t.imageUrl} alt={t.name} className="w-12 h-12 rounded-full object-cover grayscale" />
                  <div>
                    <h4 className="text-white font-serif text-lg">{t.name}</h4>
                    <span className="text-xs text-brand-gold uppercase tracking-wider">{t.role}</span>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Brands / Collaboration */}
      <section className="py-20 border-t border-b border-neutral-900 bg-brand-dark">
        <div className="container mx-auto px-6">
          <FadeInSection>
            <p className="text-center text-gray-500 text-xs uppercase tracking-widest mb-10">As Seen In</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               <span className="text-2xl font-serif text-white">VOGUE</span>
               <span className="text-2xl font-serif text-white">HarepersBAZAAR</span>
               <span className="text-2xl font-serif text-white">ELLE</span>
               <span className="text-2xl font-serif text-white">VANITY FAIR</span>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-40 bg-neutral-900 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://picsum.photos/id/1029/1920/800" className="w-full h-full object-cover opacity-20" alt="CTA BG"/>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <FadeInSection className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-none">
              Let's create art<br/>together.
            </h2>
            <p className="text-xl text-gray-400 mb-10 font-light">
              Available for weddings, editorials, and commercial projects worldwide.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-3 bg-brand-gold text-brand-dark px-10 py-4 font-bold uppercase tracking-widest hover:bg-white transition-all duration-300"
            >
              Book a Session <ArrowRight size={18} />
            </Link>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
};

export default Home;