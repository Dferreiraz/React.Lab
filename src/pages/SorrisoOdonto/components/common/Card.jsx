import React from 'react';

export function Card({ children, className = '', hover = true, ...props }) {
  return (
    <div className={`${hover ? 'card-hover' : ''} ${className}`} {...props}>
      {children}
    </div>
  );
}
