import {
  HashRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useEffect } from "react";

import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Work from "./pages/Work";
import EasyPix from "./pages/EasyPix";
import Screenless from "./pages/Screenless";
import TableTennis from "./pages/TableTennis";
import Dora from "./pages/Dora";

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.scrollToContact && location.pathname === "/") {
      const timer = window.setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 200);

      return () => window.clearTimeout(timer);
    }

    if (location.pathname !== "/") {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const handleContactClick = () => {
    const contactSection = document.getElementById("contact");

    if (location.pathname === "/") {
      contactSection?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate("/", { state: { scrollToContact: true } });
    }
  };

  return (
    <div className="portfolio">
      <header className="navbar">
        <Link className="logo" to="/">SAYONIL DASPODDAR</Link>

        <nav>
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/education">EDUCATION</Link>
          <Link to="/work">WORK</Link>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleContactClick();
            }}
          >
            CONTACT
          </a>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/easypix" element={<EasyPix />} />
        <Route path="/work/screenless" element={<Screenless />} />
        <Route path="/work/table-tennis" element={<TableTennis />} />
        <Route path="/work/dora" element={<Dora />} />
      </Routes>

      <hr className="footer-divider" />

      <footer className="footer">
        <div className="footer-contact">
          <h2>Contact Me</h2>

          <p>
            Email:{" "}
            <a href="mailto:sayonil.dp@gmail.com">
              sayonil.dp@gmail.com
            </a>
          </p>

          <p>
            LinkedIn:{" "}
            <a
              className="linkedin-link"
              href="https://www.linkedin.com/in/sayonil-daspoddar-371537252/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sayonil Daspoddar
            </a>
          </p>
        </div>

        <div className="copyright">
          © 2026 Sayonil Daspoddar. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}

export default App;