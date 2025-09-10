import React from "react";
import MapImage from "../assets/map.png";
import PhoneImg from "../assets/phone.png";
import WhatsappImg from "../assets/whatsapp.png";
import EmailImg from "../assets/email.png";
import ShopImg from "../assets/shop.png";

const Contact = () => {
  return (
    <section
      className="py-5"
      style={{ backgroundColor: "#FFF9EE" }}
    >
      <div className="container">
        <div className="row">
          {/* LEFT SIDE - Social Boxes + Map */}
          <div className="col-12 col-lg-6 mb-4 mb-lg-0">
            <div className="row g-5">
              {/* Phone */}
              <div className="col-6 d-flex justify-content-center">
                <div
                  className="p-4 rounded-4 shadow-sm text-center bg-pitch d-flex flex-column justify-content-center align-items-center"
                  style={{ width: "200px", height: "200px"}}
                >
                  <img src={PhoneImg} alt="Phone" width={60} className="mb-3" />
                  <h6 className="fw-bold mb-1">Phone</h6>
                  <p className="mb-0">+91 12345 58920</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="col-6">
                <div
                  className="p-4 rounded-4 shadow-sm text-center bg-pitch d-flex flex-column justify-content-center align-items-center"
                  style={{ width: "200px", height: "200px"}}
                >
                  <img src={WhatsappImg} alt="WhatsApp" width={60} className="mb-3" />
                  <h6 className="fw-bold mb-1">WhatsApp</h6>
                  <p className="mb-0">+91 12345 58920</p>
                </div>
              </div>

              {/* Email */}
              <div className="col-6 d-flex justify-content-center">
                <div
                  className="p-4 rounded-4 shadow-sm text-center bg-pitch d-flex flex-column justify-content-center align-items-center"
                  style={{ width: "200px", height: "200px"}}
                >
                  <img src={EmailImg} alt="Email" width={60} className="mb-3" />
                  <h6 className="fw-bold mb-1">Email</h6>
                  <p className="mb-0">wildcrunch@gmail.com</p>
                </div>
              </div>

              {/* Shop */}
              <div className="col-6 ">
                <div
                  className="p-4 rounded-4 shadow-sm text-center bg-pitch d-flex flex-column justify-content-center align-items-center"
                  style={{ width: "200px", height: "200px"}}
                >
                  <img src={ShopImg} alt="Shop" width={60} className="mb-3" />
                  <h6 className="fw-bold mb-1">Our Shop</h6>
                  <p className="mb-0">Himatnagar</p>
                </div>
              </div>

              {/* Google Map */}
              <div className="col-12 d-flex justify-content-center">
                <div
                  className="rounded overflow-hidden shadow-sm"
                  style={{ width: "500px", height: "200px" }}
                >
                  <img
                    src={MapImage}
                    className="w-100 h-100 object-fit-cover"
                    alt="Map"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Contact Form */}
          <div className="col-12 col-lg-6">
            <div className="ps-lg-4">
              <h2 className="fw-bold mb-3">Get In Touch</h2>
              <p className="text-muted mb-5">
                Discover our range and save fresh, premium flavors that keep
                customers coming back.
              </p>
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input
                    type="text"
                    className="form-control bg-transparent rounded-3"
                    placeholder="Your Name"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control bg-transparent rounded-3 border border-gray"
                    placeholder="wildcrunch@gmail.com"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="form-control bg-transparent rounded-3"
                    placeholder="Title"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    className="form-control bg-transparent rounded-3"
                    rows="8"
                    placeholder="Type Here..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn w-100"
                  style={{
                    backgroundColor: "#E07A5F",
                    color: "#fff",
                    borderRadius: "20px",
                  }}
                >
                  Send Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
