import { Routes, Route } from "react-router-dom";

import Home from "../pages/homePage/homePage.jsx";
import About from "../pages/about/about.jsx";
import Services from "../pages/servicesPage/servicesPage.jsx";
import Contact from "../pages/contactUs/contactUs.jsx";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/quienes-somos" element={<About />} />
      <Route path="/servicios" element={<Services />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}