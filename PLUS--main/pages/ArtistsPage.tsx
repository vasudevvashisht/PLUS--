import React, { useState, useMemo } from 'react';
import { MOCK_ARTISTS, GALLERY_ARTWORKS } from '../constants';
import { type ArtistProfile } from '../types';

// Augment the ArtistProfile type to include a featured artwork
interface ArtistProfileWithArtwork extends ArtistProfile {
  featuredArtworkUrl: string;
}

const ArtistsPage: React.FC = () => {
  
  // Associate each artist with a featured artwork using useMemo for performance
  const artistsWithArtwork: ArtistProfileWithArtwork[] = useMemo(() => {
    return MOCK_ARTISTS.map(artist => {
      const artwork = GALLERY_ARTWORKS.find(art => art.artist === artist.name);
      return {
        ...artist,
        // Use a placeholder if no artwork is found for an artist
        featuredArtworkUrl: artwork ? artwork.imageUrl : `https://picsum.photos/seed/${artist.id}/800/1000`,
      };
    });
  }, []);

  // State for the artist currently being hovered over
  const [hoveredArtist, setHoveredArtist] = useState<ArtistProfileWithArtwork | null>(null);
  // State for the artist that has been clicked/selected, initialized with the first artist
  const [pinnedArtist, setPinnedArtist] = useState<ArtistProfileWithArtwork | null>(artistsWithArtwork[0]);

  // The active artist is the one being hovered, falling back to the one that's pinned
  const activeArtist = hoveredArtist || pinnedArtist;

  const handleMouseEnter = (artist: ArtistProfileWithArtwork) => {
    setHoveredArtist(artist);
  };

  const handleMouseLeave = () => {
    setHoveredArtist(null);
  };

  const handleClick = (artist: ArtistProfileWithArtwork) => {
    // If the clicked artist is already pinned, unpin it. Otherwise, pin the new one.
    setPinnedArtist(prevPinned => (prevPinned?.id === artist.id ? null : artist));
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-extrabold uppercase tracking-tighter">Artists</h1>
        <p className="mt-4 text-black/80 max-w-2xl mx-auto">
          The visionaries shaping the future of contemporary art.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
        {/* Artist Names List */}
        <div onMouseLeave={handleMouseLeave}>
          <ul className="border-t border-neutral-200">
            {artistsWithArtwork.map((artist) => {
              const isArtistActive = activeArtist?.id === artist.id;
              const isArtistPinned = pinnedArtist?.id === artist.id;
              
              const activeClass = 'text-black';
              const inactiveClass = 'text-black/40 hover:text-black';

              return (
                <li
                  key={artist.id}
                  onMouseEnter={() => handleMouseEnter(artist)}
                  onClick={() => handleClick(artist)}
                  className="border-b border-neutral-200 cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isArtistPinned}
                  aria-label={`View artwork by ${artist.name}`}
                >
                  <h2
                    className={`py-6 md:py-8 text-3xl md:text-5xl font-extrabold uppercase tracking-tighter transition-colors duration-300 ease-in-out ${
                      isArtistActive ? activeClass : inactiveClass
                    }`}
                  >
                    {artist.name}
                  </h2>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Artwork Image Display */}
        <div className="relative w-full h-96 md:h-[40rem] md:sticky md:top-32">
            {/* Background for empty state */}
            {!activeArtist && (
                <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center">
                    <p className="text-black/60">Hover over or select an artist to view their work.</p>
                </div>
            )}
            {/* Container for cross-fading images */}
             <div className="absolute inset-0">
                {artistsWithArtwork.map(artist => (
                    <img
                        key={artist.id}
                        src={artist.featuredArtworkUrl}
                        alt={`Artwork by ${artist.name}`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
                           activeArtist?.id === artist.id ? 'opacity-100' : 'opacity-0'
                        }`}
                        aria-hidden={activeArtist?.id !== artist.id}
                        loading="lazy"
                    />
                ))}
             </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistsPage;