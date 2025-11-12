import React from 'react';

export interface LayoutProps {
  children: React.ReactNode;
  direction?: 'row' | 'column';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  align?: 'flex-start' | 'center' | 'flex-end';
  className?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  direction = 'column',
  justify = 'flex-start',
  align = 'flex-start',
  className = '',
}) => {
  return (
    <div
      className={`flex flex-${direction} justify-${justify} items-${align} ${className}`}
    >
      {children}
    </div>
  );
};