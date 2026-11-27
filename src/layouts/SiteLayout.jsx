import { Outlet } from 'react-router-dom';
import Ticker from '../components/Ticker.jsx';
import Header from '../components/Header.jsx';
import CharityBar from '../components/CharityBar.jsx';
import Footer from '../components/Footer.jsx';
import MobileDonateBar from '../components/MobileDonateBar.jsx';
import ScrollManager from '../components/ScrollManager.jsx';
import '../styles/layout.css';

/** Shared page chrome: ticker, sticky nav, 501(c)(3) bar, content, footer, mobile donate bar. */
export default function SiteLayout() {
  return (
    <>
      <ScrollManager />
      <div className="site">
        <a href="#main" className="skip-link">Skip to content</a>
        <Ticker />
        <Header />
        <CharityBar />
        <main id="main">
          <Outlet />
        </main>
        <Footer />
        <MobileDonateBar />
      </div>
    </>
  );
}
