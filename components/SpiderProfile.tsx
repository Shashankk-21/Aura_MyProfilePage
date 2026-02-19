import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { UserData } from '../types';
import DecryptedText from './DecryptedText';
import SpiderBackground from './SpiderBackground';
import SpiderCard from './SpiderCard';

// --- MOCK DATA ---
const mockUserData: UserData = {
  name: "Rohan Sharma",
  college: "Gogte Institute of Technology",
  auraId: "AURA-26-7734",
  isPaid: true,
  avatarUrl: "https://i.pinimg.com/564x/01/21/e4/0121e427d142d76550702d733900a6e4.jpg",
  role: "Participant",
  level: 12,
  stats: {
    energy: 85, // Tech Prowess
    creativity: 92, // Cultural Vibe
    charisma: 78 // Aura Energy
  }
};

const GlitchAvatar: React.FC<{ src: string; size?: string }> = ({ src, size = "w-48 h-48" }) => {
  return (
    <div className={`relative ${size} group`}>
      {/* Base Image */}
      <div className="absolute inset-0 overflow-hidden border-2 border-cyan-400 bg-black z-10">
        <img src={src} alt="Avatar" className="w-full h-full object-cover filter contrast-125 grayscale group-hover:grayscale-0 transition-all duration-300" />
      </div>

      {/* Cyan Glitch Layer */}
      <div className="absolute inset-0 overflow-hidden border-2 border-cyan-400 mix-blend-screen opacity-0 group-hover:opacity-70 transition-opacity duration-100 z-20 animate-glitch-1 pointer-events-none">
        <img src={src} alt="Avatar Glitch 1" className="w-full h-full object-cover" style={{ transform: 'translateX(-5px)', filter: 'sepia(100%) hue-rotate(130deg) saturate(200%)' }} />
      </div>

      {/* Magenta Glitch Layer */}
      <div className="absolute inset-0 overflow-hidden border-2 border-magenta-500 mix-blend-screen opacity-0 group-hover:opacity-70 transition-opacity duration-100 z-20 animate-glitch-2 pointer-events-none">
        <img src={src} alt="Avatar Glitch 2" className="w-full h-full object-cover" style={{ transform: 'translateX(5px)', filter: 'sepia(100%) hue-rotate(280deg) saturate(200%)' }} />
      </div>
    </div>
  );
};

const CustomCursor: React.FC = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorDotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const cursor = cursorRef.current;
      const dot = cursorDotRef.current;
      if (!cursor || !dot) return;

      const moveCursor = (e: MouseEvent) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      };

      window.addEventListener('mousemove', moveCursor);
      return () => window.removeEventListener('mousemove', moveCursor);
    }, []);

    return (
      <>
        {/* Reticle */}
        <div ref={cursorRef} className="fixed top-0 left-0 w-8 h-8 border-2 border-cyan-400 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference transition-transform duration-75 ease-out flex items-center justify-center">
            <div className="w-full h-[1px] bg-cyan-400/50 absolute top-1/2 left-0 -translate-y-1/2" />
            <div className="h-full w-[1px] bg-cyan-400/50 absolute left-1/2 top-0 -translate-x-1/2" />
        </div>
        {/* Dot */}
        <div ref={cursorDotRef} className="fixed top-0 left-0 w-2 h-2 bg-magenta-500 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference" />
      </>
    );
};

const SpiderProfile: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyId = () => {
    navigator.clipboard.writeText(mockUserData.auraId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${mockUserData.auraId}&bgcolor=000&color=0ff&format=svg`;

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-white selection:bg-cyan-400 selection:text-black font-sans overflow-x-hidden pb-12 cursor-none">
      <SpiderBackground />
      <CustomCursor />

      <style>{`
        @keyframes glitch-1 {
          0% { clip-path: inset(20% 0 80% 0); transform: translate(-2px, 1px); }
          20% { clip-path: inset(60% 0 10% 0); transform: translate(2px, -1px); }
          40% { clip-path: inset(40% 0 50% 0); transform: translate(-2px, 2px); }
          60% { clip-path: inset(80% 0 5% 0); transform: translate(2px, -2px); }
          80% { clip-path: inset(10% 0 70% 0); transform: translate(-1px, 1px); }
          100% { clip-path: inset(30% 0 20% 0); transform: translate(1px, -1px); }
        }
        @keyframes glitch-2 {
          0% { clip-path: inset(10% 0 60% 0); transform: translate(2px, -1px); }
          20% { clip-path: inset(80% 0 5% 0); transform: translate(-2px, 2px); }
          40% { clip-path: inset(30% 0 20% 0); transform: translate(2px, 1px); }
          60% { clip-path: inset(15% 0 80% 0); transform: translate(-1px, -2px); }
          80% { clip-path: inset(55% 0 10% 0); transform: translate(1px, 2px); }
          100% { clip-path: inset(40% 0 30% 0); transform: translate(-2px, 1px); }
        }
        .animate-glitch-1 {
          animation: glitch-1 2.5s infinite linear alternate-reverse;
        }
        .animate-glitch-2 {
            animation: glitch-2 3s infinite linear alternate-reverse;
        }
      `}</style>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col items-start">
           <h3 className="text-cyan-400/80 tracking-[0.2em] text-xl font-bold uppercase font-['Teko'] border-l-4 border-magenta-500 pl-3 animate-pulse">
             Multiverse ID // Classified
           </h3>
        </div>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5 auto-rows-fr">

          {/* 1. PROFILE PICTURE */}
          <div className="md:col-span-1 md:row-span-2 flex justify-center items-start pt-2">
             <SpiderCard glowColor="cyan" className="flex items-center justify-center p-6">
                <GlitchAvatar src={mockUserData.avatarUrl} size="w-48 h-48 md:w-56 md:h-56" />
                <div className="absolute bottom-4 right-4 bg-cyan-400 text-black text-xs font-bold px-2 py-0.5 font-['Orbitron'] uppercase transform rotate-[-5deg]">
                  LVL.{mockUserData.level}
                </div>
             </SpiderCard>
          </div>

          {/* 2. NAME CARD */}
          <div className="md:col-span-3 min-h-[200px]">
            <SpiderCard glowColor="magenta" className="flex flex-col justify-center px-8 md:px-12 relative">
                 <div className="absolute top-4 right-4 bg-magenta-500 text-white text-[10px] font-bold px-3 py-1 font-['Orbitron'] uppercase tracking-wider">
                   Spider-Society Member
                 </div>

                 {/* Decorative background elements */}
                 <div className="absolute inset-0 opacity-20"
                      style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #ff00ff 10px, #ff00ff 11px)' }}
                 />

                 <h1 className="text-6xl md:text-9xl font-bold text-white font-['Teko'] uppercase leading-[0.85] tracking-wide mt-4 drop-shadow-[4px_4px_0_rgba(255,0,255,0.5)]">
                    {mockUserData.name}
                 </h1>
                 <p className="text-cyan-400 text-xl md:text-2xl font-['Rajdhani'] mt-2 tracking-[0.2em] uppercase font-bold">
                    {mockUserData.role} // Dimension 42
                 </p>
            </SpiderCard>
          </div>

          {/* 3. AURA ID with QR Code */}
          <div className="md:col-span-2">
              <SpiderCard glowColor="cyan" className="p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between border-b border-cyan-500/30 pb-2">
                    <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest font-['Teko']">Identity Chip</span>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-ping" />
                        <div className="w-2 h-2 bg-magenta-500 rounded-full" />
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-between mt-4 gap-6">
                     <div className="flex-grow">
                        <div className="flex items-center gap-3">
                          <div className="text-4xl md:text-6xl font-['Teko'] font-bold text-white tracking-widest break-all drop-shadow-[0_0_5px_rgba(0,255,255,0.8)]">
                              <DecryptedText
                                text={mockUserData.auraId}
                                speed={40}
                                maxIterations={15}
                                animateOn="view"
                                revealDirection="start"
                                className="text-white"
                                encryptedClassName="text-cyan-500/50"
                              />
                          </div>

                          <button
                            onClick={handleCopyId}
                            className="p-2 hover:bg-cyan-500/20 rounded transition-colors group relative border border-transparent hover:border-cyan-500"
                            title="Copy ID"
                          >
                            {copied ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              </svg>
                            )}
                          </button>
                        </div>

                        <div className="mt-2 text-xs text-cyan-500/70 font-mono tracking-widest">
                            // VALID FOR MULTIVERSE TRAVEL
                        </div>
                     </div>

                     {/* QR Code */}
                     <div className="relative group/qr shrink-0">
                        <div className="w-24 h-24 bg-black p-1 transition-transform duration-300 group-hover/qr:scale-[1.5] group-hover/qr:rotate-3 shadow-[0_0_15px_rgba(0,255,255,0.3)] border border-cyan-500">
                          <img
                            src={qrCodeUrl}
                            alt="QR Code"
                            className="w-full h-full object-contain pixelated invert"
                          />
                        </div>
                     </div>
                  </div>
              </SpiderCard>
          </div>

          {/* 4. PAYMENT STATUS */}
          <div className="md:col-span-1">
            <SpiderCard
                glowColor={mockUserData.isPaid ? 'cyan' : 'magenta'}
                className="p-6 flex flex-col justify-center items-center relative"
            >
                <div className="text-xs text-white/50 uppercase tracking-widest font-['Teko'] mb-4 absolute top-4 left-4">Status</div>

                {mockUserData.isPaid ? (
                <div className="flex flex-col items-center z-10">
                    <div className="w-16 h-16 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 mb-2 bg-cyan-950/30 rounded-full shadow-[0_0_20px_rgba(0,255,255,0.4)] animate-pulse">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <span className="text-4xl font-['Teko'] font-bold text-white tracking-widest drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]">GRANTED</span>
                </div>
                ) : (
                <div className="flex flex-col items-center z-10">
                    <div className="w-16 h-16 border-2 border-magenta-500 flex items-center justify-center text-magenta-500 mb-2 bg-magenta-950/30 rounded-full shadow-[0_0_20px_rgba(255,0,255,0.4)]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <span className="text-4xl font-['Teko'] font-bold text-magenta-500 tracking-widest drop-shadow-[0_0_8px_rgba(255,0,255,0.8)]">DENIED</span>
                </div>
                )}
            </SpiderCard>
          </div>

           {/* 5. COLLEGE DETAILS */}
           <div className="md:col-span-4">
               <SpiderCard glowColor="white" className="p-8 group">
                  <div className="flex flex-col md:flex-row h-full justify-between md:items-end relative z-10">
                     <div>
                       <div className="flex items-center gap-2 mb-2">
                          <div className="text-cyan-400 text-xs font-['Orbitron'] uppercase tracking-widest border border-cyan-500/50 px-2 py-0.5">Base of Operations</div>
                       </div>
                       <h2 className="text-4xl md:text-6xl font-['Teko'] font-medium text-white uppercase tracking-wide leading-none glitch-text hover:text-cyan-100 transition-colors">
                         {mockUserData.college}
                       </h2>
                     </div>

                     <div className="flex flex-col items-start md:items-end gap-2 mt-6 md:mt-0">
                        <span className="text-2xl font-['Teko'] text-white/80">
                           Sector: Belagavi, Karnataka
                        </span>
                        <div className="flex gap-2">
                            <span className="text-xs bg-cyan-900/40 border border-cyan-500/30 px-3 py-1 text-cyan-200 font-mono">CODE: GIT-BGV</span>
                            <span className="text-xs bg-magenta-900/40 border border-magenta-500/30 px-3 py-1 text-magenta-200 font-mono">ZONE: NORTH</span>
                        </div>
                     </div>
                  </div>
               </SpiderCard>
           </div>

           {/* 6. STATS ROW */}
           <div className="md:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Tech Prowess */}
              <SpiderCard glowColor="cyan" className="p-4">
                 <h4 className="text-cyan-400 font-['Teko'] text-xl uppercase tracking-widest mb-2">Tech Prowess</h4>
                 <div className="w-full h-4 bg-gray-800 border border-gray-600 relative overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mockUserData.stats.energy}%` }}
                        transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                        className="h-full bg-cyan-400 relative"
                    >
                        <div className="absolute top-0 right-0 h-full w-2 bg-white/50" />
                    </motion.div>
                 </div>
                 <div className="text-right text-xs font-mono text-cyan-400 mt-1">{mockUserData.stats.energy}% SYNCHRONIZED</div>
              </SpiderCard>

              {/* Cultural Vibe */}
              <SpiderCard glowColor="magenta" className="p-4">
                 <h4 className="text-magenta-500 font-['Teko'] text-xl uppercase tracking-widest mb-2">Cultural Vibe</h4>
                 <div className="w-full h-4 bg-gray-800 border border-gray-600 relative overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mockUserData.stats.creativity}%` }}
                        transition={{ duration: 1.5, delay: 0.7, ease: "circOut" }}
                        className="h-full bg-magenta-500 relative"
                    >
                        <div className="absolute top-0 right-0 h-full w-2 bg-white/50" />
                    </motion.div>
                 </div>
                 <div className="text-right text-xs font-mono text-magenta-500 mt-1">{mockUserData.stats.creativity}% OVERDRIVE</div>
              </SpiderCard>

              {/* Aura Energy */}
              <SpiderCard glowColor="white" className="p-4">
                 <h4 className="text-white font-['Teko'] text-xl uppercase tracking-widest mb-2">Aura Energy</h4>
                 <div className="w-full h-4 bg-gray-800 border border-gray-600 relative overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mockUserData.stats.charisma}%` }}
                        transition={{ duration: 1.5, delay: 0.9, ease: "circOut" }}
                        className="h-full bg-white relative"
                    >
                         <div className="absolute top-0 right-0 h-full w-2 bg-cyan-400" />
                    </motion.div>
                 </div>
                 <div className="text-right text-xs font-mono text-white mt-1">{mockUserData.stats.charisma}% STABLE</div>
              </SpiderCard>
           </div>

        </div>

        {/* Footer */}
        <div className="mt-12 flex justify-between items-end opacity-60">
           <div className="text-[10px] text-cyan-600 font-mono tracking-[0.3em]">
             AURA 2026 // CULTURAL FEST // SYSTEM V.2.0.4
           </div>
           <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-magenta-500" />
        </div>

      </div>
    </div>
  );
};

export default SpiderProfile;