import React, { useState, useEffect } from "react";
import "./Services.css";

import GreenIcon from "../assets/IconG.png";
import WhiteIcon from "../assets/IconW.png";

const logoStyle = {
  width: "40px",
  height: "40px",
  marginRight: "10px",
};

const Services = () => {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    fetch("https://68874237071f195ca97ff703.mockapi.io/api/v1/title")
      .then((res) => res.json())
      .then((data) => setCards(data))
      .catch((error) => console.error("Error fetching services:", error));
  }, []);

  return (
    <>
      <div className="container services-section d-flex flex-column flex-md-row align-items-start mb-5">
        <h2 className="header me-md-4 mb-md-0">Services</h2>
        <div className="col">
          <p className="services-intro">
            At our digital marketing agency, we offer a range of services to
            help businesses grow and succeed online. These services include:
          </p>
        </div>
      </div>

      <div className="container my-5">
        <div className="row g-4 justify-content-center">
          {cards.map((card) => (
            <div className="col-12 col-lg-6" key={card.id}>
              <div
                className="p-4 h-100 d-flex flex-column justify-content-between card-hover"
                style={{
                  backgroundColor: card.backgroundColor,
                  borderRadius: "40px",
                  padding: "30px",
                  overflow: "hidden",
                  boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.2)",
                  gap: "20px",
                }}
              >
                <div className="d-flex justify-content-between align-items-start">
                  <h3
                    style={{
                      color: "#000",
                      backgroundColor: card.textBackgroundColor,
                      padding: "3px 10px",
                      borderRadius: "15px",
                      display: "inline-block",
                      width: "220px",
                      margin: "5px",
                      fontFamily: "Space Grotesk",
                      fontWeight: 500,
                    }}
                  >
                    {card.title}
                  </h3>

                  <img
                    src={card.image}
                    alt="Service"
                    style={{
                      width: "210px",
                      height: "210px",
                      borderRadius: "20px",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <div className="d-flex align-items-center mb-2">
                  <a href="#">
                    <img
                      src={
                        card.linkColor === "#FFFFFF" ? WhiteIcon : GreenIcon
                      }
                      alt="Logo"
                      style={logoStyle}
                    />
                  </a>
                  <a
                    href="#"
                    className="text-decoration-none fw-semibold d-none d-lg-inline"
                    style={{
                      color: card.linkColor,
                      fontFamily: "Space Grotesk",
                      fontWeight: 400,
                      fontSize: "20px",
                    }}
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Services;
