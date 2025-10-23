import React from 'react';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export const Layout = ({ children, showNavbar = true, showFooter = true }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {showNavbar && <Navbar />}
      <main className="flex-1">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};

