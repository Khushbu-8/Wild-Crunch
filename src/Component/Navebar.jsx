import React, { useEffect, useState } from "react";
import Logo from "../assets/logo.png";
import Line from "../assets/Linenav.png";
import { Heart, ShoppingCart, User } from "lucide-react";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav
        className={`navbar navbar-expand-lg ${
          sticky ? "shadow fixed-top" : ""
        }`}
        style={{
          backgroundColor: "#F8F7E5",
          zIndex: 1050,
        }}
      >
        <div className="container">
          {/* Logo */}
          <a className="navbar-brand d-flex align-items-center" href="/">
            <img src={Logo} alt="Logo" width="140" className="img-fluid" />
          </a>

          {/* Toggler */}
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Items */}
          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >
            <ul className="navbar-nav align-items-center gap-3">
              {/* Wishlist */}
              <li className="nav-item">
                <button
                  className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderColor: "#000",
                    color: "#000",
                  }}
                >
                  <Heart size={20} strokeWidth={1.8} />
                </button>
              </li>

              {/* Cart */}
              <li className="nav-item">
                <button
                  className="btn d-flex align-items-center gap-2 px-4 py-2 rounded-pill text-white fw-semibold"
                  style={{
                    backgroundColor: "#f3b718",
                    transition: "all 0.3s ease-in-out",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#e2a500")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#f3b718")
                  }
                >
                  <ShoppingCart size={20} strokeWidth={1.8} />
                  CART
                </button>
              </li>

              {/* User */}
              <li className="nav-item">
                <button
                  className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderColor: "#000",
                    color: "#000",
                  }}
                >
                  <User size={20} strokeWidth={1.8} />
                </button>
              </li>

              {/* Hamburger Menu */}
              <li className="nav-item d-lg-none">
                <button className="btn p-0 d-flex flex-column justify-content-center align-items-center gap-1">
                  <span
                    className="bg-black rounded"
                    style={{ width: "25px", height: "3px" }}
                  ></span>
                  <span
                    className="bg-black rounded"
                    style={{ width: "25px", height: "3px" }}
                  ></span>
                  <span
                    className="bg-black rounded"
                    style={{ width: "25px", height: "3px" }}
                  ></span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Wavy Line Below Navbar */}
      <div
        style={{
          backgroundColor: "#F8F7E5",
          
        }}
      >
        <img src={Line} alt="Line" className="img-fluid w-100" />
      </div>
    </>
  );
};

export default Navbar;
