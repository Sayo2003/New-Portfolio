import {
  HashRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useEffect } from "react";

// Portfolio page components
import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Work from "./pages/Work";
import EasyPix from "./pages/EasyPix";
import Screenless from "./pages/Screenless";
import TableTennis from "./pages/TableTennis";
import Dora from "./pages/Dora";

// Inner layout and routing component placed inside <HashRouter> so router hooks work
function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  // Runs whenever the active route or navigation state changes
  useEffect(() => {
    // If navigating back to Home with `scrollToContact` state, wait briefly for Home to mount
    // before smoothly scrolling to the `#contact` banner section
    if (location.state?.scrollToContact && location.pathname === "/") {
      const timer = window.setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 200);

      // Clean up the timeout if the user navigates away before 200ms elapses
      return () => window.clearTimeout(timer);
    }

    // Reset scroll position to the top when entering any subpage
    if (location.pathname !== "/") {
      window.scrollTo(0, 0);
    }
  }, [location]);

  // Scrolls directly to `#contact` if already on Home, or routes to `/` with scroll state first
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
      {/* Persistent top navigation bar across all routes */}
      <header className="navbar">
        <Link className="logo" to="/">SAYONIL DASPODDAR</Link>

        <nav>
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/education">EDUCATION</Link>
          <Link to="/work">WORK</Link>
          {/* Prevent default anchor jump so React Router / smooth scroll handles the action */}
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

      {/* Route table mapping URL paths to their corresponding page components */}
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

      {/* Persistent footer with direct email, LinkedIn profile, and copyright */}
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
            {/* Opens LinkedIn in a new tab with noopener noreferrer for security */}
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

// Root component wrapping the app in HashRouter for GitHub Pages subpath hosting
function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}

// Export App as the root component mounted in main.tsx
export default App;