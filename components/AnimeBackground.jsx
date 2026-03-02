import React, { useState, useEffect } from 'react';

const images = [
  '/assets/ComicyAnimeBg.jpeg',
  '/assets/ComicyAnimeBg2.jpeg',
  '/assets/ComicyAnimeBg3.jpeg',
  '/assets/ComicyAnimeBg4.jpeg',
  '/assets/ComicyAnimeBg5.jpeg',
  '/assets/ComicyAnimeBg6.jpeg',
  '/assets/ComicyAnimeBg7.jpeg',
  '/assets/ComicyAnimeBg8.jpeg',
  '/assets/ComicyAnimeBg9.jpeg',
  '/assets/ComicyAnimeBg10.jpeg',
];

const AnimeBackground = () => {
  // Start with a random image so it feels different on each reload
  const [currentImageIndex, setCurrentImageIndex] = useState(() =>
    Math.floor(Math.random() * images.length)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#111]">
       {/* Background Image Layer - Cycling with Crossfade */}
       {images.map((img, index) => (
         <div
           key={img}
           className="absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms] ease-in-out"
           style={{
             backgroundImage: `url('${img}')`,
             filter: 'grayscale(100%) contrast(1.1) brightness(0.4)',
             opacity: index === currentImageIndex ? 0.4 : 0
           }}
         />
       ))}

       {/* Paper Texture Overlay */}
       <div className="absolute inset-0 opacity-20 mix-blend-overlay"
         style={{
            backgroundImage: `url('https://www.transparenttextures.com/patterns/cream-paper.png')`
         }}
       />

       {/* Halftone / Manga Dot Effect */}
       <div className="absolute inset-0 opacity-[0.1]"
         style={{
           backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
           backgroundSize: '16px 16px'
         }}
       />

       {/* Vignette for focus */}
       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
    </div>
  );
};

export default AnimeBackground;