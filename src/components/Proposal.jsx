import React from "react";
import PropImg from "../assets/prop.png";
import "./Team.css"
const Proposal = () => {
  return (
    <div className="Proposal-Section ">
      <div
        className="container my-5 py-5 mt-5"
        style={{
          height: "330px",
          width: "100%",
          backgroundColor: "#F3F3F3",
          borderRadius: "30px",
          padding: "40px",
          position: "relative",
        }}
      >
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h3
              className="text-head my-2 mx-3"
              style={{
                fontFamily: "Space Grotesk",
                fontSize: "30px",
                fontWeight: "500px",
              }}
            >
              Let’s make things happen
            </h3>
            <p
              className="Paragraph my-3 mx-3 "
              style={{
                fontFamily: "Space Grotesk",
                fontSize: "18px",
                fontWeight: "400",
                lineHeight: "100%",
                width: "100%",
                maxWidth: "500px",
                wordWrap: "break-word",
              }}
            >
              Contact us today to learn more about how our digital marketing
              services can help your business grow and succeed online.
            </p>
            <div className="d-flex justify-content-center justify-content-lg-start">
              <button
                className="btn btn-dark py-2 mt-3 mt-lg-4 rounded-4 team-button "
                style={{
                  width: "270px",
                  height: "60px",
                  fontFamily: "Space Grotesk",
                  fontWeight: "400",
                  fontSize: "18px",
                  lineHeight: "28px",
                }}
              >
                Get your free proposal
              </button>
            </div>
          </div>
        </div>
        <img
          src={PropImg}
          alt="Proposal Illustration"
          className="position-absolute d-none d-lg-block"
          style={{
            right: "30px",
            bottom: "-10px",
            maxHeight: "360px",
            zIndex: 1,
          }}
        />
      </div>
    </div>
  );
};
export default Proposal;
