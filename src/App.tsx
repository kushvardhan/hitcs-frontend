import { Routes, Route } from "react-router-dom";

import RootLayout from "./components/layout/RootLayout";

import HomePage from "./pages/Home/Home";
import AboutPage from "./pages/About/AboutPage";
import SectionPage from "./pages/Service/ServicePage";
import ContactPage from "./pages/Contact/Contact";
import ClientsPage from "./pages/Clients/Clients";
import NotFound from "./components/ui/NotFound";
import Careers from "./pages/Careers/Careers";
import CaseStudy from "./pages/CaseStudy/CaseStudy";

export default function App() {
  return (
    <Routes>
      {/* Layout wrapper */}
      <Route element={<RootLayout />}>
        {/* Homepage */}
        <Route path="/" element={<HomePage />} />

        {/* Other pages */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<SectionPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/case-study" element={<CaseStudy />} />
      </Route>

      {/* 404 route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
