import React from "react";
import "./CompanyLogo.css";
import logo1 from "../assets/amazon.png"
import logo2 from "../assets/dribble.png"
import logo3 from "../assets/hubspot.png"
import logo4 from "../assets/notion.png"
import logo5 from "../assets/netflix.png"
import logo6 from "../assets/zoom.png"

const Logos = () => {
  return ( 
    <div className="logos-section">
     <div className="flex-container">
        <div className="logo"> <img src={logo1} alt="amazon logo" /></div>
        <div className="logo"><img src={logo2} alt="dribble logo" /> </div>
        <div className="logo"><img src={logo3} alt="hubspot logo" /> </div>
        <div className="logo"> <img src={logo4} alt="notion logo" /></div>
        <div className="logo"> <img src={logo5} alt="netflix logo" /></div>
        <div className="logo"><img src={logo6} alt="zoom logo" /> </div>
      </div>
    </div>

  );
};

export default Logos;