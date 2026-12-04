import {
  HashRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useEffect } from "react";

// Main and project page components
import Home from "./pages/Home";
import About from "./pages/About";
import PhotographyEssay from "./pages/PhotographyEssay";
import Work from "./pages/Work";
import EasyPix from "./pages/EasyPix";
import Screenless from "./pages/Screenless";
import TableTennis from "./pages/TableTennis";
import Dora from "./pages/Dora";

// Inner layout and routing component placed inside HashRouter so router hooks work
function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  // Handle cross-page scrolling to #contact and reset scroll position on subpages
  useEffect(() => {
    // Wait briefly for Home to mount before scrolling to #contact when arriving from another route
    if (location.state?.scrollToContact && location.pathname === "/") {
      const timer = window.setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 200);

      // Clear the timer if the user navigates away before 200ms passes
      return () => window.clearTimeout(timer);
    }

    // Start subpages at the top instead of keeping the previous route's scroll offset
    if (location.pathname !== "/") {
      window.scrollTo(0, 0);
    }
  }, [location]);

  // Smoothly scroll to #contact on Home, or navigate to Home first with scroll state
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
      {/* Top navigation bar shared across all routes */}
      <header className="navbar">
        <Link className="logo" to="/">SAYONIL DASPODDAR</Link>

        <nav>
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT</Link>
          {/* Photography series blog replacing the former Education route */}
          <Link to="/photography">PHOTOGRAPHY</Link>
          <Link to="/work">WORK</Link>
          {/* Intercept default anchor behavior so smooth scrolling handles the jump */}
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

      {/* Active route view based on the current URL hash path */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/photography" element={<PhotographyEssay />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/easypix" element={<EasyPix />} />
        <Route path="/work/screenless" element={<Screenless />} />
        <Route path="/work/table-tennis" element={<TableTennis />} />
        <Route path="/work/dora" element={<Dora />} />
      </Routes>

      <hr className="footer-divider" />

      {/* Shared footer with direct email, LinkedIn, GitHub, and copyright notice */}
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
            {/* Open external profile safely in a new tab */}
            <a
              className="social-link"
              href="https://www.linkedin.com/in/sayonil-daspoddar-371537252/"
              target="_blank"
              rel="noopener noreferrer"
            >
              SD
            </a>
          </p>

          <p>
            GitHub:{" "}
            {/* Open GitHub profile safely in a new tab */}
            <a
              className="social-link"
              href="https://github.com/Sayo2003"
              target="_blank"
              rel="noopener noreferrer"
            >
              GIT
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

// Wrap the app in HashRouter so subpath hosting (such as GitHub Pages) works cleanly
function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}

export default App;