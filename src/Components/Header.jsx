import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Header = () => {

  // ✅ Redux cart data
  const cartItems = useSelector((state) => state.cart.cart) || [];

  const cartCount = cartItems.length;

  return (
    <header className="header-banner">

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg bg-body-tertiary pt-3">
        <div className="container d-flex justify-content-between align-items-center">

          {/* LOGO */}
          <Link className="navbar-brand" to="/">
            <img
              src={logo}
              alt="Logo"
              className="img-fluid logo w-50"
            />
          </Link>

          {/* NAV ITEMS */}
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-5 pe-3">

              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">Pages</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">Portfolio</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">Blog</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">Elements</a>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/products">Shop</Link>
              </li>

            </ul>
          </div>

          {/* ICONS */}
          <div className="home-icons d-flex justify-content-between align-items-center gap-4 ps-4">

            {/* CART ICON */}
            <Link to="/cart" className="position-relative cart-icon">
              <i className="ri-shopping-cart-2-fill"></i>

              <span className="position-absolute start-100 translate-middle badge rounded-pill bg-light text-dark">
                {cartCount}
              </span>
            </Link>

            <i className="ri-search-line d-lg-flex d-none"></i>
            <i className="ri-menu-line"></i>

          </div>

        </div>
      </nav>

      {/* HEADER CONTENT (same as your UI) */}
      <div className="header-content container">
        <h1>Put the Kettle On!</h1>

        <p>
          Etiam convallis, felis quis dapibus dictum, libero mauris luctus,
          non fringilla purus ligula non justo.
        </p>

        <button className="view-btn mt-3 d-sm-flex d-none">
          VIEW FEATURES
        </button>
      </div>

    </header>
  );
};

export default Header;