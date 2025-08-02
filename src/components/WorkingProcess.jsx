import React from "react";
import "./WorkingProcess.css";

const Working = () => {
  return (
    <>
      <div className=" container Working-section d-flex flex-column flex-md-row align-items-center align-items-md-start text-center text-md-start">
        <h2 className="header me-md-4 mb-3">Our Working Process</h2>
        <div className="col">
          <p className="Working-intro">
            Step-by-Step Guide to Achieving 
            Your Business Goals
          </p>
        </div>
      </div>

 <div className="container my-5 d-flex flex-column ">
  <div className="accordion" id="chapters">
    <div className="accordion-item w-100 mb-3">
      <h2 className="accordion-header" id="header1">
        <button
          className="accordion-button"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#chapter1"
          aria-expanded="false"
          aria-controls="chapter1"
        >
          <span className="step-number mx-3">01</span>
          <span className="head mx-3">Consultation</span>
        </button>
      </h2>
      <div
        id="chapter1"
        className="accordion-collapse collapse show"
        aria-labelledby="header1"
        data-bs-parent="#chapters"
      >
        <div className="accordion-body">
          <p className="mx-3">
            During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.
          </p>
        </div>
      </div>
    </div>
    <div className="accordion-item w-100 mb-3">
      <h2 className="accordion-header" id="header2">
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#chapter2"
          aria-expanded="false"
          aria-controls="chapter2"
        >
          <span className="step-number mx-3">02</span>
          <span className="head mx-3">Research and Strategy Development</span>
        </button>
      </h2>
      <div
        id="chapter2"
        className="accordion-collapse collapse"
        aria-labelledby="header2"
        data-bs-parent="#chapters"
      >
        <div className="accordion-body">
          <p className="mx-3">
            During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.
          </p>
        </div>
      </div>
    </div>

    <div className="accordion-item w-100 mb-3">
      <h2 className="accordion-header" id="header3">
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#chapter3"
          aria-expanded="false"
          aria-controls="chapter3"
        >
          <span className="step-number mx-3">03</span>
          <span className="head mx-3">Implementation</span>
        </button>
      </h2>
      <div
        id="chapter3"
        className="accordion-collapse collapse"
        aria-labelledby="header3"
        data-bs-parent="#chapters"
      >
        <div className="accordion-body">
          <p className="mx-3">
            During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.
          </p>
        </div>
      </div>
    </div>

    <div className="accordion-item w-100 mb-3">
      <h2 className="accordion-header" id="header4">
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#chapter4"
          aria-expanded="false"
          aria-controls="chapter4"
        >
          <span className="step-number mx-3">04</span>
          <span className="head mx-3">Monitoring and Optimization</span>
        </button>
      </h2>
      <div
        id="chapter4"
        className="accordion-collapse collapse"
        aria-labelledby="header4"
        data-bs-parent="#chapters"
      >
        <div className="accordion-body">
          <p className="mx-3">
            During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.
          </p>
        </div>
      </div>
    </div>
    <div className="accordion-item w-100 mb-3">
      <h2 className="accordion-header" id="header5">
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#chapter5"
          aria-expanded="false"
          aria-controls="chapter5"
        >
          <span className="step-number mx-3">05</span>
          <span className="head mx-3">Reporting and Communication</span>
        </button>
      </h2>
      <div
        id="chapter5"
        className="accordion-collapse collapse"
        aria-labelledby="header5"
        data-bs-parent="#chapters"
      >
        <div className="accordion-body">
          <p className="mx-3">
            During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.
          </p>
        </div>
      </div>
    </div>

 
    <div className="accordion-item w-100 mb-3">
      <h2 className="accordion-header" id="header6">
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#chapter6"
          aria-expanded="false"
          aria-controls="chapter6"
        >
          <span className="step-number mx-3">06</span>
          <span className="head mx-3">Continual Improvement</span>
        </button>
      </h2>
      <div
        id="chapter6"
        className="accordion-collapse collapse"
        aria-labelledby="header6"
        data-bs-parent="#chapters"
      >
        <div className="accordion-body">
          <p className="mx-3">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus accusantium voluptatibus deserunt dolor in, omnis modi cumque iste commodi labore sequi assumenda soluta ea eos doloribus error expedita. Nam, odio?
          </p>
        </div>
      </div>
    </div>

  </div>
</div>

    </>
  );
};
export default Working;
