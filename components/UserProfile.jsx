import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import DecryptedText from './DecryptedText';
import { ParticleCard, GlobalSpotlight } from './MagicCard';
import AnimeBackground from './AnimeBackground';

// --- MOCK BACKEND DATA ---
const mockBackendResponse = {
  name: "Rohan Sharma",
  college: "Gogte Institute of Technology",
  auraId: "AURA-26-7734",
  isPaid: true,
  avatarUrl: null, // Empty for backend integration
  role: "Participant",
  level: 12,
  stats: {
    energy: 85,
    creativity: 92,
    charisma: 78
  },
  registeredEvents: [
    { id: 'ev1', name: "Cosplay Competition", date: "Day 1", time: "10:00 AM", status: "Confirmed" },
    { id: 'ev2', name: "Anime Quiz", date: "Day 2", time: "2:00 PM", status: "Waitlist" },
    { id: 'ev3', name: "Voice Acting Workshop", date: "Day 2", time: "4:30 PM", status: "Confirmed" }
  ]
};

const UserProfile = () => {
  const containerRef = useRef(null);
  const profileImgRef = useRef(null);
  const nameRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulate Backend Fetch
  useEffect(() => {
    const fetchData = async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      setUserData(mockBackendResponse);
      setLoading(false);
    };

    fetchData();
  }, []);

  // Animations after data loads
  useEffect(() => {
    if (!loading && userData) {
      const ctx = gsap.context(() => {
        gsap.set(".bento-item", { visibility: "visible" });

        gsap.from(".bento-item", {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.2,
          clearProps: "opacity, visibility"
        });

        if (profileImgRef.current) {
          gsap.from(profileImgRef.current, {
            scale: 0.8,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.7)",
            delay: 0.3
          });
        }

        if (nameRef.current) {
          gsap.from(nameRef.current, {
            x: -30,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            delay: 0.4
          });
        }

      }, containerRef);

      return () => ctx.revert();
    }
  }, [loading, userData]);

  const handleCopyId = () => {
    if (!userData) return;
    navigator.clipboard.writeText(userData.auraId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="relative min-h-screen w-full bg-[#111] text-white flex items-center justify-center font-['Teko']">
        <AnimeBackground />
        <div className="z-10 text-4xl animate-pulse tracking-widest uppercase">
          Initializing Aura Link...
        </div>
      </div>
    );
  }

  // QR Code URL
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${userData.auraId}&bgcolor=000&color=fff&format=svg`;

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-white selection:bg-cyan-500 selection:text-black font-sans overflow-x-hidden pb-12">
      <AnimeBackground />

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both infinite;
        }
        /* Glassmorphism Utilities */
        .glass-panel {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }
      `}</style>

      <div ref={containerRef} className="relative z-10 container mx-auto px-4 py-8 md:py-12 max-w-7xl">

        <GlobalSpotlight
          containerRef={containerRef}
          glowColor="0, 255, 255"
          spotlightRadius={600}
        />

        {/* Header */}
        <div className="mb-6 flex flex-col items-start bento-item">
          <h3 className="text-cyan-400 tracking-wider text-xl font-bold uppercase font-['Teko'] border-l-4 border-cyan-500 pl-3 drop-shadow-[0_0_5px_rgba(0,255,255,0.5)]">
            My Profile
          </h3>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5 auto-rows-fr">

          {/* 1. PROFILE PICTURE */}
          <div className="md:col-span-1 md:row-span-2 flex justify-center items-start pt-2 bento-item">
             <div ref={profileImgRef} className="relative w-48 h-48 md:w-60 md:h-60 aspect-square z-20 group">
                {/* Image Container */}
                <div className="absolute inset-0 overflow-hidden border-2 border-cyan-500/50 bg-black/50 shadow-[0_0_20px_rgba(0,255,255,0.2)] transform rotate-[-2deg] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105 flex items-center justify-center">
                   {userData.avatarUrl ? (
                     <img
                       src={userData.avatarUrl}
                       alt="Profile"
                       className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                     />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-cyan-500/50" viewBox="0 0 20 20" fill="currentColor">
                         <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                       </svg>
                     </div>
                   )}
                </div>

                {/* Level Badge */}
                <div className="absolute -bottom-2 -right-2 bg-cyan-500 text-black text-sm font-bold px-3 py-1 font-['Teko'] uppercase border border-black transform rotate-[2deg] group-hover:rotate-0 transition-transform">
                  LVL.{userData.level}
                </div>
             </div>
          </div>

          {/* 2. NAME CARD */}
          <ParticleCard
            className="md:col-span-3 bento-item min-h-[200px] flex flex-col justify-center px-8 md:px-10 relative group glass-panel"
            glowColor="0, 255, 255"
          >
             <div className="absolute top-4 right-4 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-bold px-2 py-0.5 font-['Rajdhani'] uppercase tracking-wider">
               Student
             </div>

             {/* Tech/Cyber decoration */}
             <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,transparent_25%,rgba(0,255,255,0.1)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />

             <h1 ref={nameRef} className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-white font-angel uppercase leading-[0.85] tracking-wide mt-2 drop-shadow-[0_0_10px_rgba(0,255,255,0.3)]">
                {userData.name}
             </h1>
             <p className="text-cyan-200/60 text-lg md:text-xl font-['Rajdhani'] mt-2 tracking-wider uppercase font-semibold pl-1">
                {userData.role}
             </p>
          </ParticleCard>

          {/* 3. AURA ID */}
          <ParticleCard className="md:col-span-2 bento-item p-6 flex flex-col justify-between glass-panel relative overflow-visible" glowColor="0, 255, 255">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 z-10">
                <span className="text-cyan-400/70 text-sm font-bold uppercase tracking-widest font-['Teko']">Aura ID</span>
                <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
              </div>

              <div className="flex flex-row items-center justify-between mt-4 z-10 gap-4">
                 <div className="flex-grow">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl md:text-5xl font-['Teko'] font-bold text-white tracking-widest break-all">
                          <DecryptedText
                            text={userData.auraId}
                            speed={60}
                            maxIterations={10}
                            animateOn="view"
                            revealDirection="start"
                            className="text-cyan-100"
                            encryptedClassName="text-cyan-500/30"
                          />
                      </div>

                      <button
                        onClick={handleCopyId}
                        className="p-2 hover:bg-white/5 rounded transition-colors group relative"
                        title="Copy ID"
                      >
                        {copied ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-500/60 group-hover:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        )}

                        <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-cyan-500 text-black text-[10px] px-2 py-1 font-bold uppercase transition-opacity duration-200 ${copied ? 'opacity-100' : 'opacity-0'} whitespace-nowrap`}>
                          Copied!
                        </span>
                      </button>
                    </div>

                    <div className="mt-2 text-xs text-cyan-700/80 font-mono">
                        VALID FOR ENTRY
                    </div>
                 </div>

                 {/* QR Code */}
                 <div className="relative group/qr shrink-0">
                    <div className="w-20 h-20 bg-white p-1 rounded-sm overflow-hidden transition-transform duration-300 group-hover/qr:scale-[2] group-hover/qr:translate-y-[-20px] group-hover/qr:translate-x-[-20px] group-hover/qr:z-50 shadow-lg border border-cyan-500 cursor-pointer origin-bottom-right">
                      <img
                        src={qrCodeUrl}
                        alt="QR Code"
                        className="w-full h-full object-contain pixelated"
                      />
                    </div>
                 </div>
              </div>
          </ParticleCard>

          {/* 4. PAYMENT STATUS */}
          <ParticleCard
            className="md:col-span-1 bento-item p-6 flex flex-col justify-center items-center relative overflow-hidden glass-panel"
            glowColor={userData.isPaid ? '0, 255, 128' : '255, 50, 50'}
          >
             <div className="text-xs text-white/50 uppercase tracking-widest font-['Teko'] mb-3">Payment</div>

             {userData.isPaid ? (
               <div className="flex flex-col items-center z-10">
                  <div className="w-14 h-14 border-2 border-green-400 flex items-center justify-center text-green-400 mb-2 bg-green-900/20 rounded-full shadow-[0_0_15px_rgba(0,255,128,0.3)] animate-pulse">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-3xl font-['Teko'] font-bold text-green-400 tracking-widest drop-shadow-[0_0_8px_rgba(0,255,128,0.5)]">PAID</span>
               </div>
             ) : (
               <div className="flex flex-col items-center z-10 group cursor-warning">
                  <div className="w-14 h-14 border-2 border-red-500 flex items-center justify-center text-red-500 mb-2 bg-red-950/20 rounded-full animate-shake hover:bg-red-900/30 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <span className="text-3xl font-['Teko'] font-bold text-red-500 tracking-widest animate-pulse">UNPAID</span>
                  <span className="text-[10px] text-red-400 mt-1 uppercase tracking-wider font-bold">Action Required</span>
               </div>
             )}
          </ParticleCard>

           {/* 5. REGISTERED EVENTS (New Block) */}
           <ParticleCard className="md:col-span-4 bento-item p-6 relative overflow-hidden glass-panel" glowColor="255, 100, 255">
              <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
                 <div className="text-fuchsia-400 text-sm font-['Teko'] uppercase tracking-widest px-2 py-0.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10">Events</div>
                 <h2 className="text-2xl font-['Teko'] text-white uppercase tracking-wide">Registered Events</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {userData.registeredEvents.map((event) => (
                  <div key={event.id} className="relative group/event bg-white/5 border border-white/10 p-4 rounded hover:bg-white/10 transition-colors overflow-hidden">
                    <div className="absolute left-0 top-0 w-1 h-full bg-fuchsia-500/50 group-hover/event:bg-fuchsia-400 transition-colors" />
                    <h4 className="text-xl font-['Teko'] text-white tracking-wide">{event.name}</h4>
                    <div className="flex justify-between items-center mt-2">
                      <div className="text-xs font-mono text-gray-400">
                        <span className="text-fuchsia-300">{event.date}</span> • {event.time}
                      </div>
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        event.status === 'Confirmed' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
                      }`}>
                        {event.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
           </ParticleCard>

           {/* 6. COLLEGE DETAILS */}
           <ParticleCard className="md:col-span-4 bento-item p-8 relative overflow-hidden group glass-panel" glowColor="255, 255, 255">
              <div className="absolute right-0 top-0 w-1/2 h-full opacity-5 bg-[radial-gradient(circle,white_2px,transparent_2.5px)] bg-[length:10px_10px]" />

              <div className="relative z-10 flex flex-col md:flex-row h-full justify-between md:items-end">
                 <div>
                   <div className="flex items-center gap-2 mb-2">
                      <div className="text-white/60 text-xs font-['Teko'] uppercase tracking-widest border border-white/30 px-2 py-0.5 rounded-full">College</div>
                   </div>
                   <h2 className="text-3xl md:text-5xl font-['Teko'] font-medium text-white uppercase tracking-wide leading-none">
                     {userData.college}
                   </h2>
                 </div>

                 <div className="flex flex-col items-start md:items-end gap-1 mt-4 md:mt-0">
                    <span className="text-xl font-['Teko'] text-white">
                       Belagavi, Karnataka
                    </span>
                    <div className="flex gap-2">
                        <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">CODE: GIT-BGV</span>
                        <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">ZONE: NORTH</span>
                    </div>
                 </div>
              </div>
           </ParticleCard>

        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-between items-end opacity-40 bento-item">
           <div className="text-[10px] text-gray-400 font-mono">
             AURA 2026 // CULTURAL FEST
           </div>
           <div className="h-1 w-24 bg-white/20" />
        </div>

      </div>
    </div>
  );
};

export default UserProfile;