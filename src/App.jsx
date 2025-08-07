import react from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import About from "./Pages/About";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import { useState, useEffect } from "react";
import Contact from "./Pages/Contact";
import Privacy from "./Pages/Privacy";
import Terms from "./Pages/Terms";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <div className="max-w-7xl mx-auto sticky top-0 z-50 px-4">
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </div>
        <div
          className={darkMode ? "bg-black text-white" : "bg-white text-black"}
        >
          <Footer darkMode={darkMode} />
        </div>
      </div>
    </Router>
  );
}

export default App;
