import React from "react";
import Illustration from "../assets/Illustration.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Header.css";

const Header = () => {
  return (
    <div className="header-container custom-header d-flex align-items-center">
      <div className="container-fluid ">
        <div className="row align-items-center">
          {/* mobile screen */}
          <div className="col-12 d-lg-none order-1 mb-4">
            <div className="text-center">
              <h1 className="header-heading ">
                Navigating the digital landscape for success
              </h1>
            </div>
          </div>

          {/*desktop screenn*/}
          <div className="col-lg-6 d-none d-lg-block">
            <div className="header-content pe-lg-4 ">
              <h1 className="header-heading mb-4">
                Navigating the digital landscape for success
              </h1>
              <p className="header-paragraph mb-4">
                Our digital marketing agency helps businesses grow and succeed
                online through a range of services including SEO, PPC, social
                media marketing, and content creation.
              </p>
              <button className="header-button mt-2">
                Book a consultation
              </button>
            </div>
          </div>

          <div className="col-lg-6 col-12 order-2 mb-4 mb-lg-0">
            <div className="text-center me-2">
              <img
                src={Illustration}
                alt="Digital marketing illustration"
                className="header-image img-fluid"
              />
            </div>
          </div>

          {/*mobile screen */}
          <div className="col-12 d-lg-none order-3">
            <div className="text-center px-3">
              <p className="header-paragraph mb-4">
                Our digital marketing agency helps businesses grow and succeed
                online through a range of services including SEO, PPC, social
                media marketing, and content creation.
              </p>
              <button className="header-button">Book a consultation</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
