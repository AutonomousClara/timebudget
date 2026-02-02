import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export default function Card({ children, className = '', title }: CardProps) {
  return (
    <div className={`bg-gray-800 rounded-xl p-6 border border-gray-700 ${className}`}>
      {title && <h2 className="text-xl font-bold mb-4 text-white">{title}</h2>}
      {children}
    </div>
  );
}
