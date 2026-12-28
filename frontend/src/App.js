import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Reviews from "./pages/Reviews";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Pass from "./pages/Pass";
import ConditionsKlub from "./pages/ConditionsKlub";
import NotFound from "./pages/NotFound";
import MentionsLegales from "./pages/MentionsLegales";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="prestations" element={<Services />} />
          <Route path="experience-vip" element={<Navigate to="/prestations" replace />} />
          <Route path="galerie" element={<Gallery />} />
          <Route path="a-propos" element={<About />} />
          <Route path="avis" element={<Reviews />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
          <Route path="pass" element={<Pass />} />
          <Route path="klub/conditions" element={<ConditionsKlub />} />
          <Route path="mentions-legales" element={<MentionsLegales />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
