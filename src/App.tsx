import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import ScrollToTop from "./components/ScrollToTop";
import Welcome from "./components/welcome";
import Compstatus from "./components/compstatus";
import About from "./components/about";
import Services from "./components/services";
import FleetShowcase from "./components/fleetShowcase";
import Compstatus2 from "./components/compstatus2";
import Career from "./components/career";
import Signup from "./components/signup";
import Footer from "./components/footer";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import CareerDetailPage from "./pages/CareerDetailPage";
import FleetOrderPage from "./pages/FleetOrderPage";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Welcome />
              <Compstatus />
              <About />
              <Services />
              <FleetShowcase />
              <Compstatus2 />
              <Career />
            </>
          }
        />
        <Route path="/services" element={<ServiceDetailPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/careers" element={<CareerDetailPage />} />
        <Route path="/careers/:slug" element={<CareerDetailPage />} />
        <Route path="/fleet/:slug/order" element={<FleetOrderPage />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      <Footer />
    </>
  );
}