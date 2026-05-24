import React from 'react';

/**
 * Standard luxury layout envelope providing responsive horizontal paddings and breath space.
 */
export const Container = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`w-full max-w-[1640px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
};

export default Container;
