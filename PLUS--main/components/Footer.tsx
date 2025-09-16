import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent border-t mt-12 border-neutral-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
          <p className="text-sm uppercase tracking-widest text-black/60">
            &copy; {new Date().getFullYear()} PLUS Art Collective. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-black">
            <a href="#" className="transition-opacity duration-300 hover:opacity-60">Instagram</a>
            <a href="#" className="transition-opacity duration-300 hover:opacity-60">X (Twitter)</a>
            <Link to="/contact" className="transition-opacity duration-300 hover:opacity-60">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;