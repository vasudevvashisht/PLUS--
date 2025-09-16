import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { MenuIcon } from './icons/MenuIcon';
import { CloseIcon } from './icons/CloseIcon';
import Logo from './Logo';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `uppercase tracking-widest text-sm ${
      isActive ? 'text-black' : 'text-black/60 hover:text-black'
    }`;
    
  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-3 text-base uppercase tracking-widest ${
      isActive
        ? 'text-black bg-neutral-100'
        : 'text-black/60 hover:text-black hover:bg-neutral-100'
    }`;

  const headerClasses = `fixed top-0 left-0 w-full z-50 border-b bg-white bg-opacity-80 backdrop-blur-sm border-neutral-200`;
  
  const mobileMenuClasses = `${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden absolute top-20 left-0 w-full border-b bg-white border-neutral-200`;

  return (
    <header className={headerClasses}>
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/">
              <Logo />
            </Link>
          </div>

          <nav className="hidden md:flex md:items-center md:space-x-10">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.name} to={link.path} className={linkClass}>
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none text-black/60 hover:text-black`}
              aria-label="Main menu"
              aria-expanded="false"
            >
              {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={mobileMenuClasses}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={mobileLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;