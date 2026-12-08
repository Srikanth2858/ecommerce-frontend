
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import "../css/Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  // Get logged-in user from localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("loggedInUser");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Update user details when login/logout happens
  useEffect(() => {
    const updateUser = () => {
      const savedUser = localStorage.getItem("loggedInUser");

      setCurrentUser(savedUser ? JSON.parse(savedUser) : null);
    };

    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setCurrentUser(null);
    closeMenu();
  };

  return (
    <>
      {/* Main Navigation Bar */}
      <nav className="navbar">

        {/* Hamburger Menu */}
        <button
          className="menu-button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          ☰
        </button>

        {/* ShopEasy Logo */}
        <Link to="/" className="logo">
          ShopEasy
        </Link>

        {/* Search Bar */}
        <div className="navbar-search">
          <SearchBar />
        </div>

        {/* Navigation Links */}
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>

          {!currentUser && (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}

          <li><Link to="/cart">🛒 Cart</Link></li>
        </ul>

      </nav>

      {/* Category Navigation Bar */}
      <div className="categories">
        <Link to="/products?category=Electronics">💻 Electronics</Link>
        <Link to="/products?category=Shoes">👟 Shoes</Link>
        <Link to="/products?category=Watches">⌚ Watches</Link>
        <Link to="/products?category=Headphones">🎧 Headphones</Link>
        <Link to="/products?category=Cameras">📷 Cameras</Link>
        <Link to="/products?category=Bags">🎒 Bags</Link>
      </div>

      {/* Sidebar Overlay */}
      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeMenu}
        ></div>
      )}

      {/* Left Sidebar */}
      <div className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>

        {/* Sidebar Header */}
        <div className="sidebar-header">
          <h2>My Account</h2>

          <button
            className="close-button"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* User Details */}
        <div className="user-details">
          <div className="user-avatar">👤</div>

          <h3>
            Welcome, {currentUser ? currentUser.name : "Guest"}!
          </h3>

          <p>
            {currentUser ? currentUser.email : "Please login"}
          </p>
        </div>

        <hr />

        {/* Account Options */}
        <div className="sidebar-links">

          <Link to="/profile" onClick={closeMenu}>
            👤 My Profile
          </Link>

          <Link to="/orders" onClick={closeMenu}>
            📦 My Orders
          </Link>

          <Link to="/wishlist" onClick={closeMenu}>
            ❤️ My Wishlist
          </Link>

          <Link to="/cart" onClick={closeMenu}>
            🛒 My Cart
          </Link>

        </div>

        <hr />

        {/* Shopping Categories */}
        <h3 className="sidebar-title">
          Shopping Categories
        </h3>

        <div className="sidebar-links">

          <Link to="/products?category=Electronics" onClick={closeMenu}>
            💻 Electronics
          </Link>

          <Link to="/products?category=Shoes" onClick={closeMenu}>
            👟 Shoes
          </Link>

          <Link to="/products?category=Watches" onClick={closeMenu}>
            ⌚ Watches
          </Link>

          <Link to="/products?category=Headphones" onClick={closeMenu}>
            🎧 Headphones
          </Link>

          <Link to="/products?category=Cameras" onClick={closeMenu}>
            📷 Cameras
          </Link>

          <Link to="/products?category=Bags" onClick={closeMenu}>
            🎒 Bags
          </Link>

        </div>

        <hr />

        {/* Logout / Login */}
        {currentUser ? (
          <Link
            to="/login"
            className="logout-link"
            onClick={handleLogout}
          >
            🚪 Logout
          </Link>
        ) : (
          <Link
            to="/login"
            className="logout-link"
            onClick={closeMenu}
          >
            🔑 Login
          </Link>
        )}

      </div>
    </>
  );
}

export default Navbar;
