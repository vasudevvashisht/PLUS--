import React, { useState, useMemo } from 'react';
import { GALLERY_ARTWORKS, MOCK_ARTISTS } from '../constants';

const GalleryPage: React.FC = () => {
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);

  // Use MOCK_ARTISTS for the filter list to include all represented artists
  const artists = useMemo(() => MOCK_ARTISTS.map(artist => artist.name), []);

  // Filter the artworks based on the selected artist
  const filteredArtworks = useMemo(() => {
    if (!selectedArtist) {
      return GALLERY_ARTWORKS;
    }
    return GALLERY_ARTWORKS.filter(artwork => artwork.artist === selectedArtist);
  }, [selectedArtist]);

  return (
    <div className="flex">
      {/* Sidebar for artist filtering */}
      <aside className="fixed top-20 left-0 h-[calc(100vh-80px)] w-16 hover:w-64 transition-all duration-300 ease-in-out bg-white border-r border-neutral-200 z-30 group overflow-y-auto">
        {/* Vertical "Artists" text for collapsed state */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ease-in-out opacity-100 group-hover:opacity-0" aria-hidden="true">
          <span
            className="[writing-mode:vertical-rl] transform rotate-180 uppercase text-xs tracking-[0.3em] text-black/60 whitespace-nowrap"
          >
            Artists
          </span>
        </div>
        
        <nav className="mt-8">
          <ul>
            {/* "All Artists" button */}
            <li>
              <button
                onClick={() => setSelectedArtist(null)}
                className={`w-full text-left py-3 px-5 uppercase tracking-widest text-sm transition-colors duration-200 whitespace-nowrap ${
                  !selectedArtist ? 'text-black font-bold' : 'text-black/60 hover:text-black hover:bg-neutral-50'
                }`}
              >
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">All Artists</span>
              </button>
            </li>
            {/* Artist buttons */}
            {artists.map((artist) => (
              <li key={artist}>
                <button
                  onClick={() => setSelectedArtist(artist)}
                  className={`w-full text-left py-3 px-5 uppercase tracking-widest text-sm transition-colors duration-200 whitespace-nowrap ${
                    selectedArtist === artist ? 'text-black font-bold' : 'text-black/60 hover:text-black hover:bg-neutral-50'
                  }`}
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{artist}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main gallery content */}
      <main className="pl-16 w-full min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <header className="text-center mb-16">
            <h1 className="text-5xl font-extrabold uppercase tracking-tighter">Gallery</h1>
          </header>

          {filteredArtworks.length > 0 ? (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
              {filteredArtworks.map((artwork) => (
                <div key={artwork.id} className="group mb-8 break-inside-avoid">
                  <div className="overflow-hidden bg-neutral-100">
                    <img src={artwork.imageUrl} alt={artwork.title} className="w-full h-auto group-hover:scale-105 transition-transform duration-500 ease-in-out"/>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-bold">{artwork.title}</h3>
                    <p className="text-sm text-black/80">{artwork.artist}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-black/60">No works found for the selected artist.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default GalleryPage;