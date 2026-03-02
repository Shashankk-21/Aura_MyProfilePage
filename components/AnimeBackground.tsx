import React from 'react';

const AnimeBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#fff0f5]">
       {/* Background Image Layer */}
       <div 
         className="absolute inset-0 bg-cover bg-center opacity-30"
         style={{
           backgroundImage: `url('/images/anime-bg.jpeg')`,
           filter: 'contrast(1.1) brightness(1.1)'
         }}
       />
       
       {/* Paper Texture Overlay */}
       <div className="absolute inset-0 opacity-20 mix-blend-multiply"
         style={{
            backgroundImage: `url('https://www.transparenttextures.com/patterns/cream-paper.png')`
         }}
       />

       {/* Halftone / Manga Dot Effect - reduced opacity for cleaner look */}
       <div className="absolute inset-0 opacity-[0.03]"
         style={{
           backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
           backgroundSize: '8px 8px'
         }}
       />

       {/* Vignette for focus - Softer */}
       <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
    </div>
  );
};

export default AnimeBackground;
