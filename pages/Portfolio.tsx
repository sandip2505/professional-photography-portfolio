import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';
import { Category, PortfolioItem } from '../types';
import Lightbox from '../components/Lightbox';
import FadeInSection from '../components/FadeInSection';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<Category>(Category.ALL);
  const [selectedItemIndex, setSelectedItemIndex] = useState<number>(-1);
  const [isAnimating, setIsAnimating] = useState(false);

  const filteredItems = filter === Category.ALL 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  const categories = Object.values(Category);

  const handleFilterChange = (cat: Category) => {
    setIsAnimating(true);
    setFilter(cat);
    setSelectedItemIndex(-1);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleOpenLightbox = (index: number) => {
    setSelectedItemIndex(index);
  };

  const handleNext = () => {
    setSelectedItemIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    setSelectedItemIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Portfolio</h1>
          <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
        </div>

        {/* Filter Bar */}
        <FadeInSection delay="200ms" className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={`text-sm uppercase tracking-[0.2em] transition-all duration-300 pb-2 border-b-2 ${
                filter === cat 
                  ? 'text-brand-gold border-brand-gold' 
                  : 'text-gray-500 border-transparent hover:text-white hover:border-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </FadeInSection>

        {/* Masonry Grid */}
        <div className={`columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
          {filteredItems.map((item, index) => (
            <FadeInSection 
              key={item.id} 
              delay={`${(index % 3) * 100}ms`}
              className="group relative break-inside-avoid overflow-hidden cursor-pointer bg-brand-charcoal"
            >
              <div 
                className="relative overflow-hidden"
                onClick={() => handleOpenLightbox(index)}
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-90 group-hover:brightness-100" 
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center backdrop-blur-[2px]">
                   <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-brand-gold text-xs uppercase tracking-widest block mb-3">{item.category}</span>
                      <h3 className="text-2xl font-serif text-white italic">{item.title}</h3>
                   </div>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

        {/* No Results */}
        {filteredItems.length === 0 && (
          <div className="text-center py-32 text-gray-500 font-serif italic text-xl">
            No projects found in this category.
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedItemIndex !== -1 && (
        <Lightbox 
          item={filteredItems[selectedItemIndex]}
          isOpen={selectedItemIndex !== -1}
          onClose={() => setSelectedItemIndex(-1)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}
    </div>
  );
};

export default Portfolio;