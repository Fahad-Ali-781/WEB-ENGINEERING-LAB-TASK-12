
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AUTH/AuthContext";

function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/">Product Catalog</Link>

      {isAuthenticated && (
        <>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">Orders</Link>

          <button onClick={handleLogout}>
            Logout
          </button>
        </>
      )}

      {!isAuthenticated && (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}

export default Navbar;
