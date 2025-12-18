import React from 'react';
import { X, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { PortfolioItem } from '../types';

interface LightboxProps {
  item: PortfolioItem;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ item, isOpen, onClose, onNext, onPrev }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
      
      {/* Controls */}
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-white z-20 p-2 transition-colors"
      >
        <X size={32} />
      </button>

      <button 
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white hover:scale-110 transition-all p-2 z-20 hidden md:block"
      >
        <ChevronLeft size={48} />
      </button>

      <button 
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white hover:scale-110 transition-all p-2 z-20 hidden md:block"
      >
        <ChevronRight size={48} />
      </button>

      {/* Content */}
      <div className="relative max-w-5xl max-h-[90vh] w-full flex flex-col items-center justify-center">
        <img 
          src={item.imageUrl} 
          alt={item.title} 
          className="max-h-[80vh] max-w-full object-contain shadow-2xl border border-neutral-800"
        />
        
        <div className="mt-4 text-center">
          <h3 className="text-xl font-serif text-white">{item.title}</h3>
          <p className="text-brand-gold text-sm uppercase tracking-widest mt-1">{item.category}</p>
          {item.exif && (
            <div className="flex items-center justify-center gap-2 mt-2 text-xs text-gray-500">
              <Info size={12} />
              <span>{item.exif}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Lightbox;