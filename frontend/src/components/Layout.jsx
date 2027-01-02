import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";
import Footer from "./Footer";
import FloatingBookButton from "./FloatingBookButton";
import InstallerApp from "./InstallerApp";

const Layout = () => {
  return (
    <div className="min-h-screen bg-obsidian">
      {/* Grain overlay for texture */}
      <div className="grain-overlay" aria-hidden="true" />
      
      <Navigation />
      
      <main>
        <Outlet />
      </main>
      
      <Footer />
      
      <FloatingBookButton />

      <InstallerApp />
    </div>
  );
};

export default Layout;
