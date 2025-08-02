import React from "react";
import Icon from "../assets/Iconwhite.png";
import "./footer.css";

const style = {
  fontFamily: "Space Grotesk",
  fontSize: "18px",
  lineHeight: "100%",
  fontWeigth: "400",
};

const Footer = () => {
  return (
    <footer
      className="container bg-dark text-white px-4 py-5 mt-5"
      style={{
        borderTopLeftRadius: "45px",
        borderTopRightRadius: "45px",
      }}
    >
      <div className="container">
        <div className="row mx-0 flex-column flex-md-row text-center text-md-start align-items-center">
          <div className="col-12 col-md-4 d-flex align-items-center justify-content-center justify-content-md-start mb-3 mb-md-0">
            <img
              src={Icon}
              alt="icon logo"
              style={{
                width: "30px",
                height: "30px",
                marginRight: "15px",
              }}
            />
            <h3
              style={{
                fontFamily: "Space Grotesk",
                height: "25px",
                width: "140px",
              }}
            >
              Positivus
            </h3>
          </div>
          <div className="col-12 col-md-5 d-flex flex-column flex-md-row align-items-center justify-content-center justify-content-md-between mt-3 footer-links gap-3">
            <a
              href="#"
              className="text-white text-decoration-underline"
              style={style}
            >
              About Us
            </a>
            <a
              href="#"
              className="text-white text-decoration-underline"
              style={style}
            >
              Services
            </a>
            <a
              href="#"
              className="text-white text-decoration-underline"
              style={style}
            >
              Use Cases
            </a>
            <a
              href="#"
              className="text-white text-decoration-underline"
              style={style}
            >
              Pricing
            </a>
            <a
              href="#"
              className="text-white text-decoration-underline"
              style={style}
            >
              Blog
            </a>
          </div>

        
          <div className="col-12 col-md-3 d-flex justify-content-center justify-content-md-end mt-3 footer-icons gap-3">
            <a
              href="#"
              className="text-white"
              style={{ width: "30px", height: "30px" }}
            >
              <i className="fab fa-linkedin fs-3"></i>
            </a>
            <a
              href="#"
              className="text-white"
              style={{ width: "30px", height: "30px" }}
            >
              <i className="fab fa-facebook fs-3"></i>
            </a>
            <a
              href="#"
              className="text-white"
              style={{ width: "30px", height: "30px" }}
            >
              <i className="fab fa-twitter fs-3"></i>
            </a>
          </div>
        </div>
      </div>

      
      <div className="container">
        <div className="row mx-0 flex-column flex-md-row align-items-center mt-5 gap-4">
         
          <div className="col-12 col-md-5 d-flex">
            <div className="d-flex flex-column text-center text-md-start align-items-center align-items-md-start">
              <h5
                style={{
                  width: "fit-content",
                  borderRadius: "7px",
                  paddingRight: "7px",
                  paddingLeft: "7px",
                  backgroundColor: "#B9FF66",
                  color: "#000",
                  fontFamily: "Space Grotesk",
                }}
              >
                Contact Us:
              </h5>
              <p className="mt-3" style={style}>
                Email: info@positivus.com
              </p>
              <p style={style}>Phone: 555-567-8901</p>
              <address style={style}>
                Address: 1234 Main St
                <br />
                Moonstone City, Stardust State 12345
              </address>
            </div>
          </div>

          <div
            className="col-12 col-md-6 d-flex flex-column flex-md-row justify-content-center align-items-center"
            style={{
              borderRadius: "14px",
              padding: "40px 20px",
              backgroundColor: "#292A32",
              gap: "20px",
            }}
          >
            <input
              type="email"
              className="form-control custom-input"
              placeholder="Email"
              style={{
                backgroundColor: "transparent",
                border: "1px solid white",
                color: "white",
                borderRadius: "14px",
                maxWidth: "300px",
                height: "67px",
              }}
            />
            <button className="btn custom-btn mt-3 mt-md-0">
              Subscribe to news
            </button>
          </div>
        </div>

        <hr style={{ margin: "1rem 0", borderTop: "3px solid #ffffff" }} />
      </div>

     
      <div className="container">
        <div className="row mx-0 text-center text-md-start">
          <div className="col-12 col-md-6 d-flex flex-column flex-md-row align-items-start justify-content-start justify-content-md-start gap-2 mt-4">
            <p className="mb-0">© 2023 Positivus. All Rights Reserved.</p>
            <a href="#" className="text-white text-decoration-underline">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
