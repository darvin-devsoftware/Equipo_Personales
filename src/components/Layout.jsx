import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';

export default function Layout() {
  return (
    <>
      <Header />
      <div className="flex flex-col min-h-screen pt-16">
        <Outlet />
      </div>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
