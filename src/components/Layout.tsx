import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import SpringCursor from './SpringCursor';
import ClickPhysics from './ClickPhysics';

export default function Layout() {
  return (
    <div className="relative min-h-screen">
      <SpringCursor />
      <ClickPhysics />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
