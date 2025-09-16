import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="relative w-14 h-14" aria-label="PLUS Art Collective Logo">
      {/* Vertical line */}
      <div className="absolute top-0 left-1/2 w-0.5 h-full transform -translate-x-1/2 bg-black"></div>
      {/* Horizontal line */}
      <div className="absolute top-1/2 left-0 w-full h-0.5 transform -translate-y-1/2 bg-black"></div>
    </div>
  );
};

export default Logo;