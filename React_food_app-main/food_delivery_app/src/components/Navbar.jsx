import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [totalItems, setTotalItems] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => {
      setUser(JSON.parse(localStorage.getItem("user")));
    };

    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      setTotalItems(cart.reduce((sum, item) => sum + item.quantity, 0));
    };

    updateUser();
    updateCartCount();

    window.addEventListener("authChange", updateUser);
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("authChange", updateUser);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("cart");   // CLEAR CART ON LOGOUT
    window.dispatchEvent(new Event("authChange"));
    window.dispatchEvent(new Event("cartUpdated"));
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">YummyFood</Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="nav-icons">

          <Link to="/cart" className="cart-icon">
            <ShoppingCart size={22} />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </Link>

          {user ? (
            <button onClick={handleLogout} className="auth-btn">Logout</button>
          ) : (
            <>
              <Link to="/login" className="auth-btn">Login</Link>
              <Link to="/signup" className="auth-btn signup-btn">Sign Up</Link>
            </>
          )}

          <button
            className="mobile-toggle"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {showMobileMenu && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setShowMobileMenu(false)}>Home</Link>
          <Link to="/menu" onClick={() => setShowMobileMenu(false)}>Menu</Link>
          <Link to="/about" onClick={() => setShowMobileMenu(false)}>About</Link>
          <Link to="/contact" onClick={() => setShowMobileMenu(false)}>Contact</Link>

          {user ? (
            <button onClick={() => { handleLogout(); setShowMobileMenu(false); }} className="auth-btn mobile-logout">
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" onClick={() => setShowMobileMenu(false)} className="auth-btn mobile-auth">Login</Link>
              <Link to="/signup" onClick={() => setShowMobileMenu(false)} className="auth-btn mobile-auth">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
