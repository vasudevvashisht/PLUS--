import React from 'react';

const services = [
  {
    name: 'Art Curation & Advisory',
    description: 'For private collectors and corporate clients, we provide expert guidance in building and managing exceptional contemporary art collections. Our advisory is tailored to your unique vision and investment goals.',
  },
  {
    name: 'Exhibition Design',
    description: 'We conceptualize and execute compelling exhibitions for galleries, institutions, and private events. Our service covers everything from thematic development to spatial design and installation.',
  },
  {
    name: 'Artist Representation',
    description: 'PLUS+ offers dedicated representation for a select roster of emerging and established artists. We focus on strategic career development, market positioning, and institutional outreach.',
  },
  {
    name: 'Commissions & Collaborations',
    description: 'Facilitating unique commissioned artworks and brand collaborations. We bridge the gap between artists and clients to create bespoke pieces that are both meaningful and impactful.',
  },
];

const ServicesPage: React.FC = () => {

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-extrabold uppercase tracking-tighter">Services</h1>
        <p className="mt-4 text-black/80 max-w-2xl mx-auto">
          Leveraging our expertise to provide bespoke services for artists, collectors, and institutions.
        </p>
      </header>

      <div className="max-w-4xl mx-auto">
        <div className="divide-y divide-neutral-200">
          {services.map((service, index) => (
            <div key={index} className="py-8">
              <h3 className="text-2xl font-bold uppercase tracking-wide">{service.name}</h3>
              <p className="mt-3 text-black/80 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;