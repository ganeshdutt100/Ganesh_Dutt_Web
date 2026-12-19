import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Preloader from "./components/ui/Preloader";
import Navbar from "./components/layout/Navbar";
import ChatBot from "./components/ui/ChatBot";
import MouseGlow from "./components/ui/MouseGlow";
import Footer from "./components/layout/Footer";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Admin/Login";

// --- 1. AOS IMPORTS ---
import AOS from "aos";
import "aos/dist/aos.css";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import GaneshResume from "./pages/GaneshResume";
import NotFound from "./pages/NotFound";

function App() {
  const location = useLocation();

  // Logic: Agar URL '/admin' hai to Navbar/Footer mat dikhao
  const isAdminRoute = location.pathname.startsWith("/admin");
  const [loading, setLoading] = useState(true);

  // Page load hote hi saved theme apply karo (Preloader ke time bhi)
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // --- 2. INITIALIZE ANIMATION AOS ---
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <>
      {loading ? (
        <Preloader />
      ) : (
        /* 👇 Light + Dark mode wrapper with smooth transition */
        <div className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white min-h-screen relative transition-colors duration-300">
          <MouseGlow />
          {!isAdminRoute && <Navbar />}

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resume" element={<GaneshResume />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>

          <ChatBot />
          {!isAdminRoute && <Footer />}
        </div>
      )}
    </>
  );
}

export default App;
