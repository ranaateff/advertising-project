import React from "react";
import "./CaseStudy.css";
import Arrow from "../assets/arrow.png";

const CaseStudy = () => {
  return (
    <>
      <div className=" container Case-section d-flex flex-column flex-md-row align-items-center align-items-md-start text-center text-md-start">
        <h2 className="header me-md-4  mb-md-0">Case Studies</h2>
        <div className="col">
          <p className="Case-intro">
            Explore Real-Life Examples of Our Proven Digital Marketing Success
            through Our Case Studies
          </p>
        </div>
      </div>
      <div className="d-none d-lg-block">
        <div
          className="container py-5 mt-4"
          style={{
            height: "300px",
            width: "100%",
            backgroundColor: "#191A23",
            borderRadius: "30px",
            padding: "40px",
            position: "relative",
          }}
        >
          <div className="row h-100 text-white ">
            <div className="col d-flex justify-content-center align-items-start">
              <div className="w-100 h-80 p-3 ">
                <p
                  style={{
                    fontFamily: "Space Grotesk",
                    fontWeight: "400",
                    fontSize: "18px",
                  }}
                >
                  For a local restaurant, we implemented a targeted PPC campaign
                  that resulted in a 50% increase in website traffic and a 25%
                  increase in sales.
                </p>
                <a href="#" className="me-3 link-hover">
                  learn more
                </a>
                <a href="#">
                  <img
                    src={Arrow}
                    alt="arrow icon"
                    style={{
                      width: "17px",
                      height: "auto",
                    }}
                  />
                </a>
              </div>
            </div>

            <div
              className="col d-flex justify-content-center align-items-start"
              style={{
                borderLeft: "2px solid #FFFFFF ",
                borderRight: "2px solid #FFFFFF",
              }}
            >
              <div className="w-100 h-80 p-3 ">
                <p
                  style={{
                    fontFamily: "Space Grotesk",
                    fontWeight: "400",
                    fontSize: "18px",
                  }}
                >
                  For a B2B software company, we developed an SEO strategy that
                  resulted in a first page ranking for key keywords and a 200%
                  increase in organic traffic.
                </p>
                <a href="#" className="me-3 link-hover">
                  learn more
                </a>
                <a href="#">
                  <img
                    src={Arrow}
                    alt="arrow icon"
                    style={{
                      width: "17px",
                      height: "auto",
                    }}
                  />
                </a>
              </div>
            </div>

            <div className="col d-flex justify-content-center align-items-start">
              <div className="w-100 h-80 p-3 mb-3 ">
                <p
                  style={{
                    fontFamily: "Space Grotesk",
                    fontWeight: "400",
                    fontSize: "18px",
                  }}
                >
                  For a national retail chain, we created a social media
                  marketing campaign that increased followers by 25% and
                  generated a 20% increase in online sales.
                </p>
                <a href="#" className="me-3 link-hover">
                  learn more
                </a>
                <a href="#">
                  <img
                    src={Arrow}
                    alt="arrow icon"
                    style={{
                      width: "17px",
                      height: "auto",
                    }}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* mobile screen*/}
      <div className="case-studies-mob d-block d-lg-none">
        <div className="horizontal-scroll-wrapper text-white mb-4">
          <div className="case-card ">
            <p>
              For a local restaurant, we implemented a targeted PPC campaign
              that resulted in a 50% increase in website traffic and a 25%
              increase in sales.
            </p>
            <a href="#" className="me-2 link-hover">
              learn more
            </a>
            <a href="#">
              <img
                src={Arrow}
                alt="arrow icon"
                style={{ width: "17px", height: "auto" }}
              />
            </a>
          </div>

          <div className="case-card ">
            <p>
              For a B2B software company, we developed an SEO strategy that
              resulted in a first page ranking for key keywords and a 200%
              increase in organic traffic.
            </p>
            <a href="#" className="me-2 link-hover">
              learn more
            </a>
            <a href="#">
              <img
                src={Arrow}
                alt="arrow icon"
                style={{ width: "17px", height: "auto" }}
              />
            </a>
          </div>

          <div className="case-card ">
            <p>
              For a national retail chain, we created a social media marketing
              campaign that increased followers by 25% and generated a 20%
              increase in online sales.
            </p>
            <a href="#" className="me-2 link-hover">
              learn more
            </a>
            <a href="#">
              <img
                src={Arrow}
                alt="arrow icon"
                style={{ width: "17px", height: "auto" }}
              />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaseStudy;
