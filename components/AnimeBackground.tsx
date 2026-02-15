import React from 'react';

const AnimeBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#e5e5e5]">
       {/* Background Image Layer - Manga Panels */}
       <div 
         className="absolute inset-0 bg-cover bg-center opacity-15"
         style={{
           backgroundImage: `url('/images/anime-bg.jpeg')`,
           filter: 'grayscale(100%) contrast(1.2)'
         }}
       />
       
       {/* Paper Texture Overlay */}
       <div className="absolute inset-0 opacity-40 mix-blend-multiply" 
         style={{
            backgroundImage: `url('https://www.transparenttextures.com/patterns/cream-paper.png')`
         }}
       />

       {/* Halftone / Manga Dot Effect */}
       <div className="absolute inset-0 opacity-[0.05]" 
         style={{
           backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
           backgroundSize: '8px 8px'
         }}
       />

       {/* Vignette for focus */}
       <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
    </div>
  );
};

export default AnimeBackground;