import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { trackPageView } from '../services/analytics';

export const Layout = () => {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Navbar />
      <main className="app-main"><Outlet /></main>
      <Footer />
    </>
  );
};
