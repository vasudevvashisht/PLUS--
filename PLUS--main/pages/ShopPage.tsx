import React from 'react';

const products = [
  { id: 1, name: 'Echo-07 Print', artist: 'Anya Volkov', price: '$450', image: 'https://picsum.photos/seed/shop1/600/800' },
  { id: 2, name: 'Metropolis Maquette', artist: 'Javier Rojas', price: '$1,200', image: 'https://picsum.photos/seed/shop2/600/600' },
  { id: 3, name: 'Resonance Study', artist: 'Kenji Tanaka', price: '$800', image: 'https://picsum.photos/seed/shop3/800/600' },
  { id: 4, name: 'Digital Relic #3', artist: 'Anya Volkov', price: '$620', image: 'https://picsum.photos/seed/shop4/600/600' },
  { id: 5, name: 'Brutalist Form II', artist: 'Javier Rojas', price: '$2,500', image: 'https://picsum.photos/seed/shop5/600/900' },
  { id: 6, name: 'Silent Wavelength', artist: 'Kenji Tanaka', price: '$950', image: 'https://picsum.photos/seed/shop6/600/600' },
];

const ShopPage: React.FC = () => {

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-extrabold uppercase tracking-tighter">Shop</h1>
      </header>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="group mb-8 break-inside-avoid">
            <div className="overflow-hidden bg-neutral-100">
              <img src={product.image} alt={product.name} className="w-full h-auto group-hover:opacity-80 transition-opacity duration-300"/>
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-lg font-bold uppercase tracking-wider">{product.name}</h3>
              <p className="text-sm text-black/80">{product.artist}</p>
              <p className="mt-2 text-lg">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopPage;