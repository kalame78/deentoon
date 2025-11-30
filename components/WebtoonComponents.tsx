import React, { useState, useEffect } from 'react';
import { generateIllustration } from '../services/geminiService';

// --- Layout Containers ---

export const WebtoonStrip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="max-w-[940px] w-full bg-white flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)] mx-auto min-h-screen">
    {children}
  </div>
);

interface PanelProps {
  children: React.ReactNode;
  theme?: 'light' | 'dark' | 'gray';
  className?: string;
  noPadding?: boolean;
}

export const Panel: React.FC<PanelProps> = ({ children, theme = 'light', className = '', noPadding = false }) => {
  const bgClass = theme === 'dark' ? 'bg-[#222] text-white' : theme === 'gray' ? 'bg-[#f9f9f9] text-[#333]' : 'bg-white text-[#333]';
  const paddingClass = noPadding ? 'p-0' : 'py-16 px-8 md:px-20';
  
  return (
    <div className={`w-full text-center border-none m-0 ${bgClass} ${paddingClass} ${className}`}>
      {children}
    </div>
  );
};

// --- Typography ---

export const MainTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h1 className="font-bangers text-[80px] md:text-[110px] text-[#FFD700] drop-shadow-[5px_5px_0_#000] leading-[0.9] mb-5 uppercase">
    {children}
  </h1>
);

export const SectionTitle: React.FC<{ children: React.ReactNode; dark?: boolean; color?: string }> = ({ children, dark = false, color }) => {
  const borderColor = color ? color : (dark ? '#fff' : '#FFD700');
  const textColor = color ? color : (dark ? '#FFD700' : '#333');
  
  return (
    <h2 
      className="font-oswald text-[40px] md:text-[50px] uppercase mb-[30px] inline-block border-b-[5px]"
      style={{ borderColor: borderColor, color: textColor }}
    >
      {children}
    </h2>
  );
};

export const Narrative: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`text-[24px] md:text-[28px] leading-relaxed mb-5 ${className}`}>
    {children}
  </p>
);

// --- Graphics ---

interface IllustrationProps {
  src?: string;
  prompt?: string;
  alt: string;
  height?: string;
  className?: string;
}

export const Illustration: React.FC<IllustrationProps> = ({ 
  src: initialSrc, 
  prompt, 
  alt, 
  height = "h-[500px] md:h-[600px]", 
  className = "" 
}) => {
  const [imageSrc, setImageSrc] = useState<string | undefined>(initialSrc);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // If a prompt is provided and we don't have a generated image yet, fetch it.
    if (prompt && !initialSrc) {
      const fetchImage = async () => {
        setLoading(true);
        setError(false);
        try {
          const generated = await generateIllustration(prompt);
          if (generated) {
            setImageSrc(generated);
          } else {
            setError(true);
          }
        } catch (e) {
          setError(true);
        } finally {
          setLoading(false);
        }
      };
      
      fetchImage();
    }
  }, [prompt, initialSrc]);

  // Default to w-full unless width is overridden in className
  const widthClass = className.includes('w-') ? '' : 'w-full';

  if (loading) {
    return (
      <div className={`${widthClass} ${height} ${className} bg-gray-200 animate-pulse flex items-center justify-center text-gray-400 font-oswald text-xl uppercase`}>
        Génération de l'illustration...
      </div>
    );
  }

  if (error || !imageSrc) {
    // Fallback if generation fails or no src provided
    return (
      <div className={`${widthClass} ${height} ${className} bg-gray-800 flex items-center justify-center text-white font-patrick text-xl p-10`}>
        <div className="text-center">
          <p className="mb-2 text-2xl">⚠️</p>
          <p>Image non disponible</p>
          <p className="text-sm opacity-50 mt-2">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <img 
      src={imageSrc} 
      alt={alt} 
      className={`${widthClass} block m-0 p-0 object-cover border-none ${height} ${className}`} 
    />
  );
};

export const Bubble: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative inline-block bg-white border-4 border-black rounded-[60px] px-10 py-6 text-[24px] md:text-[30px] shadow-[10px_10px_0_rgba(0,0,0,0.1)] my-8 mx-4 font-patrick text-black">
    {children}
    <div className="absolute -bottom-[20px] left-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[20px] border-t-white -translate-x-1/2"></div>
    <div className="absolute -bottom-[26px] left-1/2 w-0 h-0 border-l-[23px] border-l-transparent border-r-[23px] border-r-transparent border-t-[23px] border-t-black -translate-x-1/2 -z-10"></div>
  </div>
);

export const VerifiedBadge: React.FC<{ label?: string; color?: string }> = ({ label = "VÉRIFIÉ", color = "#27ae60" }) => (
  <span 
    className="font-oswald text-white px-4 py-1 text-[18px] inline-block ml-2 border-2 border-black -rotate-2"
    style={{ backgroundColor: color }}
  >
    {label}
  </span>
);

export const InfoBox: React.FC<{ children: React.ReactNode; borderColor?: string; bg?: string }> = ({ children, borderColor = "#2ecc71", bg = "#f4f4f4" }) => (
  <div 
    className="border-l-[10px] p-8 text-left my-10 text-[20px] md:text-[24px]"
    style={{ backgroundColor: bg, borderColor: borderColor }}
  >
    {children}
  </div>
);

export const Tag: React.FC<{ text: string }> = ({ text }) => (
  <span className="bg-white text-black px-5 py-2 font-bold font-oswald mx-1 uppercase text-sm md:text-base inline-block my-1">
    {text}
  </span>
);