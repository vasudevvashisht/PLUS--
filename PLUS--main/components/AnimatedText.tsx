import React from 'react';

interface AnimatedTextProps {
  text: string;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ text }) => {
  const words = text.split(' ').filter(Boolean);

  const MarqueeContent = () => (
    <div className="flex-shrink-0 flex items-center">
      {words.map((word, index) => (
        <span
          key={index}
          className="text-3xl md:text-6xl font-extrabold uppercase px-4 tracking-tighter"
        >
          {word}
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative w-full h-12 md:h-20 overflow-x-hidden border-y border-neutral-200">
      <div className="absolute top-0 left-0 animate-marquee whitespace-nowrap flex items-center h-full">
        <MarqueeContent />
        <MarqueeContent />
        <MarqueeContent />
        <MarqueeContent />
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          min-width: 200%; /* Ensure content is wide enough for seamless loop */
        }
      `}</style>
    </div>
  );
};

export default AnimatedText;
