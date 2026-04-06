import "./About.css";
import { FaUserGraduate, FaCode, FaLaptopCode } from "react-icons/fa";

function About() {
  return (
    <div className="about-container">

      {/* TITLE */}
      <h1 className="about-title">About Me</h1>

      {/* TOP SECTION */}
      <div className="about-top">

        {/* IMAGE */}
        <div className="about-image">
          <img src="/profile.JPG" alt="profile" />
        </div>

        {/* INTRO */}
        <div className="about-content">
          <p>
            I am a passionate <span>Java Full Stack Developer</span> currently pursuing 
            my final year in Computer Science. I specialize in building scalable 
            web applications using <span>Java, Spring Boot, React, and MySQL</span>.
          </p>

          <p>
            I enjoy solving real-world problems and continuously improving my 
            technical and communication skills.
          </p>
        </div>

      </div>

      {/* EDUCATION */}
      <h2 className="section-title">Education</h2>

      <div className="cards">

        <div className="card">
          <FaUserGraduate className="icon" />
          <h3>B.Tech - Computer Science</h3>
          <p>Sanskrithi School of Engineering</p>
          <span>83% | Final Year</span>
        </div>

        <div className="card">
          <FaLaptopCode className="icon" />
          <h3>Intermediate (MPC)</h3>
          <p>A.P Model Junior College</p>
          <span>82.7% | 2020 - 2022</span>
        </div>

        <div className="card">
          <FaCode className="icon" />
          <h3>10th Standard</h3>
          <p>A.P Model School</p>
          <span>98% | 2019 - 2020</span>
        </div>

      </div>

      {/* SKILLS */}
      <h2 className="section-title">Skills</h2>

      <div className="skills">

        <div className="skill">
          <p>Java</p>
          <div className="bar"><div style={{width: "85%"}}></div></div>
        </div>

        <div className="skill">
          <p>Spring Boot</p>
          <div className="bar"><div style={{width: "80%"}}></div></div>
        </div>

        <div className="skill">
          <p>React</p>
          <div className="bar"><div style={{width: "75%"}}></div></div>
        </div>

        <div className="skill">
          <p>MySQL</p>
          <div className="bar"><div style={{width: "70%"}}></div></div>
        </div>

      </div>

    </div>
  );
}

export default About;