import React from 'react';
import { MOCK_EXHIBITIONS } from '../constants';

const ExhibitionsPage: React.FC = () => {
  
  const currentAndUpcoming = MOCK_EXHIBITIONS.filter(ex => ex.status !== 'Past');
  const past = MOCK_EXHIBITIONS.filter(ex => ex.status === 'Past');

  const headerBorder = 'border-black';
  const itemBorder = 'border-neutral-200';
  const textColor = 'text-black/90';
  const headingColor = 'text-black/60';
  const descriptionColor = 'text-black/80';
  const statusBg = 'bg-black text-white';

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-extrabold uppercase tracking-tighter">Exhibitions</h1>
      </header>
      
      <section>
        <h2 className={`text-3xl font-bold uppercase tracking-wide border-b ${headerBorder} pb-4 mb-12`}>
            Current & Upcoming
        </h2>
        <div className="space-y-16">
            {currentAndUpcoming.map(exhibit => (
                <div key={exhibit.id} className="grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <img src={exhibit.imageUrl} alt={exhibit.title} className="w-full h-auto object-cover" />
                    </div>
                    <div>
                        <span className={`text-sm py-1 px-3 uppercase tracking-widest ${statusBg}`}>{exhibit.status}</span>
                        <h3 className="text-3xl font-bold mt-4">{exhibit.title}</h3>
                        <p className={`${headingColor} mt-1`}>{exhibit.dateRange}</p>
                        <p className={`mt-4 ${textColor} leading-relaxed`}>{exhibit.description}</p>
                    </div>
                </div>
            ))}
        </div>
      </section>

      <section className="mt-24">
         <h2 className={`text-3xl font-bold uppercase tracking-wide border-b ${headerBorder} pb-4 mb-12`}>
            Past Exhibitions
        </h2>
        <div className="space-y-8">
            {past.map(exhibit => (
                <div key={exhibit.id} className={`grid md:grid-cols-3 gap-8 pb-8 border-b ${itemBorder}`}>
                    <div className="md:col-span-1">
                        <h3 className="text-xl font-bold">{exhibit.title}</h3>
                        <p className={`${headingColor} text-sm mt-1`}>{exhibit.dateRange}</p>
                    </div>
                    <div className="md:col-span-2">
                        <p className={descriptionColor}>{exhibit.description}</p>
                    </div>
                </div>
            ))}
        </div>
      </section>

    </div>
  );
};

export default ExhibitionsPage;
