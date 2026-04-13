import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import ReservationsPage from "./pages/ReservationsPage";
import AboutUsPage from "./pages/AboutUsPage";
import GalleryPage from "./pages/GalleryPage";

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <div className="logo">
              <h1>Café Fausse</h1>
            </div>
            <ul className="nav-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/menu">Menu</Link>
              </li>
              <li>
                <Link to="/reservations">Reservations</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/gallery">Gallery</Link>
              </li>
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/reservations" element={<ReservationsPage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>

        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Café Fausse</h3>
              <p>1234 Culinary Ave, Suite 100</p>
              <p>Washington, DC 20002</p>
              <p>📞 (202) 555-4567</p>
            </div>
            <div className="footer-section">
              <h3>Hours</h3>
              <p>Monday-Saturday: 5:00PM - 11:00PM</p>
              <p>Sunday: 5:00PM - 9:00PM</p>
            </div>
            <div className="footer-section">
              <h3>Follow Us</h3>
              <p>Instagram | Facebook | Twitter</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Café Fausse. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
