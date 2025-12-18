import React, { useState } from 'react';
import { Maximize2, X, Play, Pause, Grid } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../constants';
import FadeInSection from '../components/FadeInSection';

const Gallery: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const [isSlideshow, setIsSlideshow] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Expanded gallery items
  const galleryImages = [...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS].map((item, i) => ({
    ...item,
    id: i + 100 
  }));

  const openFullscreen = (index: number) => {
    setCurrentIndex(index);
    setSelectedImg(galleryImages[index].imageUrl);
  };

  const closeFullscreen = () => {
    setSelectedImg(null);
    setIsSlideshow(false);
  };

  const nextImage = () => {
    const next = (currentIndex + 1) % galleryImages.length;
    setCurrentIndex(next);
    setSelectedImg(galleryImages[next].imageUrl);
  };

  React.useEffect(() => {
    let interval: any;
    if (isSlideshow && selectedImg) {
      interval = setInterval(nextImage, 3000);
    }
    return () => clearInterval(interval);
  }, [isSlideshow, selectedImg, currentIndex]);

  return (
    <div className="pt-24 min-h-screen bg-brand-dark">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end animate-fade-in-up">
        <div>
           <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold block mb-2">Visual Diary</span>
           <h1 className="text-3xl md:text-5xl font-serif text-white">Full Gallery</h1>
        </div>
        <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-widest">
           <Grid size={16} /> {galleryImages.length} Images
        </div>
      </div>

      {/* Seamless Grid */}
      <FadeInSection delay="200ms" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-0.5">
        {galleryImages.map((item, index) => (
          <div 
            key={item.id} 
            className="aspect-square overflow-hidden cursor-pointer relative group"
            onClick={() => openFullscreen(index)}
          >
             <img 
               src={item.imageUrl} 
               loading="lazy"
               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0" 
               alt="" 
             />
             <div className="absolute inset-0 bg-brand-gold/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Maximize2 className="text-white drop-shadow-md transform scale-50 group-hover:scale-100 transition-transform duration-300" />
             </div>
          </div>
        ))}
      </FadeInSection>

      {/* Fullscreen Overlay */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center">
          <div className="absolute top-0 w-full p-6 flex justify-between items-center text-white z-20 bg-gradient-to-b from-black/80 to-transparent">
             <span className="font-mono text-xs tracking-widest">{currentIndex + 1} / {galleryImages.length}</span>
             <div className="flex gap-6">
               <button onClick={() => setIsSlideshow(!isSlideshow)} className="hover:text-brand-gold transition-colors">
                 {isSlideshow ? <Pause size={24} /> : <Play size={24} />}
               </button>
               <button onClick={closeFullscreen} className="hover:text-brand-gold transition-colors">
                 <X size={24} />
               </button>
             </div>
          </div>

          <div className="w-full h-full p-4 md:p-10 flex items-center justify-center" onClick={nextImage}>
            <img 
                src={selectedImg} 
                className="max-h-full max-w-full object-contain shadow-2xl" 
                alt="Fullscreen" 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;