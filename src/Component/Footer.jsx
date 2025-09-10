import React from "react";
import logo from "../assets/logo.png";
import Vactor from "../assets/Vector-footer.png"; // yellow wave background
import LineFooter from "../assets/Line-footer.png"; // blue line image

import { BiLogoLinkedin } from "react-icons/bi";
import { FaXTwitter } from "react-icons/fa6";
import { TiSocialInstagram } from "react-icons/ti";

const Footer = () => {
  return (
    <footer
      className="pt-5"
      style={{
        backgroundColor: "#FFF9EE",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top Wave Background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "600px",
          background: `url(${Vactor}) no-repeat center top`,
          backgroundSize: "cover",
          zIndex: 1, // push behind everything
        }}
      ></div>

      <div
        className="container text-center pt-5"
        style={{ position: "relative", zIndex: 1 }}
      >
        <h1
          className="fw-bold mb-5"
          style={{ color: "#325DE8", fontSize: "70px" }}
        >

          Thank You For Your Curiosity.
        </h1>

        <div className="row text-start justify-content-between align-items-start">
          {/* Logo */}
          <div className="col-12 col-lg-3 mb-4">
            <img
              src={logo}
              alt="Wild Crunch Logo"
              width={250}
              style={{ transform: "rotate(-16.8deg)" }}
            />{" "}
          </div>

          {/* Explore */}
          <div className="col-6 col-lg-2 mb-4 manu-footer">
            <h6 className="fw-bold mb-3" style={{ color: "#275AF3" }}>
              EXPLORE
            </h6>
            <p className="mb-2">
              <a href="#" className="text-decoration-none ">
                Our Story
              </a>
            </p>
            <p className="mb-2">
              <a href="#" className="text-decoration-none ">
                Dealership
              </a>
            </p>
            <p className="mb-2">
              <a href="#" className="text-decoration-none ">
                Contact
              </a>
            </p>
          </div>

          {/* Learn */}
          <div className="col-6 col-lg-2 mb-4 manu-footer">
            <h6 className="fw-bold mb-3" style={{ color: "#275AF3" }}>
              LEARN
            </h6>
            <p className="mb-2">
              <a href="#" className="text-decoration-none">
                Home
              </a>
            </p>
            <p className="mb-2">
              <a href="#" className="text-decoration-none">
                Product
              </a>
            </p>
            <p className="mb-2">
              <a href="#" className="text-decoration-none">
                Testimonial
              </a>
            </p>
            <p className="mb-2">
              <a href="#" className="text-decoration-none">
                Cart
              </a>
            </p>
            <p className="mb-2">
              <a href="#" className="text-decoration-none">
                Wishlist
              </a>
            </p>
          </div>

          {/* Location */}
          <div className="col-12 col-lg-4 mb-4">
            <h6 className="fw-bold mb-3" style={{ color: "#275AF3" }}>
              LOCATION
            </h6>
            <p style={{ color: "#466DDF" }}>
              Survey No. 43, Shed No. 33, <br />
              Dhanda, Himmatnagar–Idar Highway, <br />
              Near Montage Laboratories, <br />
              Himmatnagar – 383001, Gujarat, India
            </p>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-3 social-icons">
              <a
                href="#"
                className="text-decoration-none"
                style={{ fontSize: "1.5rem" }}
              >
                <TiSocialInstagram style={{ color: "#466DDF" }} />
              </a>
              <a
                href="#"
                className="text-decoration-none"
                style={{ fontSize: "1.5rem" }}
              >
                <BiLogoLinkedin style={{ color: "#466DDF" }} />
              </a>
              <a
                href="#"
                className="text-decoration-none"
                style={{ fontSize: "1.5rem" }}
              >
                <FaXTwitter style={{ color: "#466DDF" }} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Blue Wavy Line */}
      <div
        style={{
          width: "100%",
          height: "40px",
          background: `url(${LineFooter}) repeat-x bottom`,
          backgroundSize: "contain",
          marginTop: "40px",
          zIndex: 1, // ensure it's visible
          position: "relative",
        }}
      ></div>

      {/* Bottom Copyright Bar */}
      <div
        className="container py-3 d-flex flex-wrap justify-content-between text-center text-md-start"
        style={{ position: "relative", zIndex: 1 }}
      >
        <p className="mb-0" style={{ color: "#0052CC" }}>
          © 2025 WildCrunch - All Rights Reserved
        </p>
        <p className="mb-0" style={{ color: "#0052CC" }}>
          Powered By Codelix IT Solutions Pvt. Ltd.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
