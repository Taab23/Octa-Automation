import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Service from "./Pages/Service";
import Solutions from "./Pages/Solutions";
import Project from "./Pages/Project";
import Career from "./Pages/Career";
import Contact from "./Pages/Contact";
import Products from "./Pages/Products";

function App() {
  return (
    <BrowserRouter basename="/Octa-Automation">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/project" element={<Project />} />
        <Route path="/products" element={<Products />} />
        <Route path="/career" element={<Career />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;