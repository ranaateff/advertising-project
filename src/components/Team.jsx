import React  from "react";
import "./Team.css";
import Pic1 from "../assets/pic1.png";
import Pic2 from "../assets/pic2.png";
import Pic3 from "../assets/pic3.png";
import Pic4 from "../assets/pic4.png";
import Pic5 from "../assets/pic5.png";
import Pic6 from "../assets/pic6.png";
import Linkedin from "../assets/linkedin.png";


const teamData = [
  {
    image: Pic1,
    linkedin_link: "#",
    title: "John Smith",
    role: "CEO and Founder",
    intro:
      "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
  },
  {
    image: Pic2,
    linkedin_link: "#",
    title: "Jane Doe",
    role: "Director of Operations",
    intro:
      "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
  },
  {
    image: Pic3,
    linkedin_link: "#",
    title: "Michael Brown",
    role: "Senior SEO Specialist",
    intro:
      "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
  },
  {
    image: Pic4,
    linkedin_link: "#",
    title: "Emily Johnson",
    role: "PPC Manager",
    intro:
      "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
  },
  {
    image: Pic5,
    linkedin_link: "#",
    title: "Brian Williams",
    role: "Social Media Specialist",
    intro:
      "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
  },
  {
    image: Pic6,
    linkedin_link: "#",
    title: "Sarah Kim",
    role: "Content Creator",
    intro:
      "2+ years of experience in writing and editing skilled in creating compelling, SEO-optimized content for various industries",
  },
];

const Team = () => {
  return (
    <>
      <div className=" container Team-section d-flex flex-column flex-md-row align-items-center align-items-md-start text-center text-md-start">
        <h2 className="header me-md-4 mb-3 mb-md-0">Team</h2>
        <div className="col">
          <p className="Team-intro">
            Meet the skilled and experienced team behind our successful digital
            marketing strategies.
          </p>
        </div>
      </div>

      <div
        className="container my-5"
        style={{ width: "100%", minHeight: "100vh" }}
      >
        <div className="row g-4 justify-content-start flex-wrap">
          {teamData.map((team, index) => (
            <div
              className={`col-12 col-md-6 col-lg-4 ${
                index >= 4 ? "d-none d-md-block" : ""
              }`}
              key={index}
            >
              <div
                className="shadow bg-white"
                style={{
                  maxWidth: "390px",
                  width:"100%",
                  height: "340px",
                  borderRadius: "45px",
                  border: "1px",
                  padding: "35px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
              
                <div className="d-flex align-items-center justify-content-between">
                  
                  <img
                    src={team.image}
                    alt={team.title}
                    style={{
                      width: "100px",
                      height: "100px",
                      marginRight: "10px",
                    }}
                  />

                
                  <div className="flex-grow-1 ms-2 mt-4">
                    <h4
                      className="mb-1"
                      style={{
                        fontFamily: "Space Grotesk",
                        fontSize: "18px",
                        lineHeight: "100%",
                        fontWeight: "500",
                      }}
                    >
                      {team.title}
                    </h4>
                    <p
                      className="text-muted mb-0"
                      style={{
                        fontFamily: "Space Grotesk",
                        fontSize: "14px",
                        lineHeight: "100%",
                        fontWeight: "400",
                      }}
                    >
                      {team.role}
                    </p>
                  </div>
                  <a
                    href={team.linkedin_link}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <img
                      src={Linkedin}
                      alt="LinkedIn"
                      style={{
                        width: "34px",
                        height: "34px",
                        marginLeft: "10px",
                      }}
                    />
                  </a>
                </div>
               
               <hr style={{ margin: "1rem 0", borderTop: "3px solid #000" }} />
              
                <p
                  style={{
                    fontFamily: "Space Grotesk",
                    fontSize: "15px",
                    height: "72px",
                    lineHeight: "130%",
                    fontWeight: "400",
                  }}
                >
                  {team.intro}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="container mt-4">
           <div className="d-flex text-end justify-content-center justify-content-md-end">
           <button className="btn btn-dark mt-3 team-button" style={{
            borderRadius:"14px",
            width:"100%",
            maxWidth:"270px",
            height:"70px",
            gap:"10px",
            fontFamily: "Space Grotesk",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "400",
           }}>
      See all team
    </button>
  </div>
</div>

      </div>
    </>
  );
};

export default Team;
