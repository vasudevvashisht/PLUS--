import React from 'react';
import { GALLERY_ARTWORKS } from '../constants';

const InteractiveGallery: React.FC = () => {
  // Duplicate the array to create a seamless loop for the marquee effect
  const artworks = [...GALLERY_ARTWORKS, ...GALLERY_ARTWORKS];

  return (
    <div
      className="group w-full overflow-hidden"
      role="region"
      aria-label="Interactive artwork gallery"
    >
      <div className="flex animate-gallery-scroll group-hover:pause-animation">
        {artworks.map((art, index) => (
          <div
            key={`${art.id}-${index}`}
            className="relative flex-shrink-0 w-80 md:w-96 h-[30rem] md:h-[36rem] mx-4 overflow-hidden cursor-pointer"
          >
            <img
              src={art.imageUrl}
              alt={art.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-white bg-opacity-0 hover:bg-opacity-80 transition-all duration-300 flex flex-col justify-end p-6 opacity-0 hover:opacity-100">
              <h4 className="text-black text-lg font-bold tracking-wide">{art.title}</h4>
              <p className="text-black/80 text-sm">{art.artist}</p>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes gallery-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-gallery-scroll {
          animation: gallery-scroll 80s linear infinite;
        }
        .pause-animation {
          animation-play-state: paused;
        }
        .animate-gallery-scroll > div:hover img {
            transform: scale(1.15);
        }
      `}</style>
    </div>
  );
};

export default InteractiveGallery;