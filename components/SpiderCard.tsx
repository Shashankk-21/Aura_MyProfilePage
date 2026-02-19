import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface SpiderCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'magenta' | 'white';
}

const SpiderCard: React.FC<SpiderCardProps> = ({
  children,
  className = '',
  glowColor = 'cyan'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring configuration for smooth but snappy movement
  const springConfig = { stiffness: 300, damping: 30 };

  // Create spring values based on mouse position
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate normalized mouse position (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Border color based on prop
  const borderColor = glowColor === 'magenta' ? '#FF00FF' : glowColor === 'white' ? '#FFFFFF' : '#00FFFF';

  return (
    <motion.div
      ref={ref}
      className={`relative h-full w-full perspective-1000 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        className="relative h-full w-full bg-black/80 border backdrop-blur-md overflow-hidden"
        style={{
          rotateX,
          rotateY,
          borderColor: isHovered ? borderColor : 'rgba(255,255,255,0.1)',
          boxShadow: isHovered
            ? `0 0 20px ${borderColor}40, 0 0 10px ${borderColor}20`
            : '0 0 0 rgba(0,0,0,0)',
        }}
        transition={{ duration: 0.2 }}
      >
        {/* Glitch Overlay on Hover */}
        {isHovered && (
          <>
            <div className="absolute inset-0 bg-white/5 z-20 pointer-events-none mix-blend-overlay animate-pulse" />
            <div
              className="absolute inset-0 z-10 pointer-events-none opacity-20"
              style={{
                backgroundImage: `linear-gradient(transparent 50%, ${borderColor} 50%)`,
                backgroundSize: '100% 4px',
              }}
            />
          </>
        )}

        {/* Content Container */}
        <div
          className="relative z-10 h-full w-full"
          style={{ transform: "translateZ(20px)" }} // Push content forward for 3D effect
        >
          {children}
        </div>

        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/30 z-20" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/30 z-20" />

        {isHovered && (
           <div
             className="absolute -top-1 -right-1 w-full h-full border border-white/20 z-0 pointer-events-none"
             style={{
                transform: 'translateZ(-10px)',
                borderColor: borderColor
             }}
           />
        )}

      </motion.div>
    </motion.div>
  );
};

export default SpiderCard;