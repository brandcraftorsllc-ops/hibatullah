import { Outlet } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import MobileDonateBar from '../components/MobileDonateBar.jsx';
import ScrollManager from '../components/ScrollManager.jsx';
import { DonationProvider } from '../context/DonationContext.jsx';
import '../styles/layout.css';

/** Shared page chrome: header, main content, footer and the mobile donate bar. */
export default function SiteLayout() {
  return (
    <DonationProvider>
      <ScrollManager />
      <div className="site">
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">
          <Outlet />
        </main>
        <Footer />
        <MobileDonateBar />
      </div>
    </DonationProvider>
  );
}
