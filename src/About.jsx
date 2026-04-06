import "./About.css";

function About() {
  return (
    <div className="about-container">

      {/* ABOUT ME */}
      <div className="about-card">
        <h1>About Me</h1>

        <p>
          I am a final-year B.Tech Computer Science student with a strong
          interest in Full Stack Development. I enjoy building modern web
          applications using Java, Spring Boot, and React.
        </p>

        <p>
          I am passionate about learning new technologies and improving my
          problem-solving skills. My goal is to become a skilled software
          engineer and contribute to real-world projects.
        </p>
      </div>

      {/* SKILLS */}
      <div className="about-card">
        <h2>Skills</h2>

        <div className="skills">
          <span>Java</span>
          <span>Spring Boot</span>
          <span>React</span>
          <span>MySQL</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
        </div>
      </div>

      {/* EDUCATION */}
      <div className="about-card">
        <h2>Education</h2>

        <div className="education">

          <div className="edu-item">
            <h3>B.Tech - Computer Science</h3>
            <p>Sanskrithi School of Engineering, Puttaparthi</p>
            <span>83% | Final Year</span>
          </div>

          <div className="edu-item">
            <h3>Intermediate (MPC)</h3>
            <p>A.P Model Junior College</p>
            <span>82.7% | 2020 - 2022</span>
          </div>

          <div className="edu-item">
            <h3>10th Standard</h3>
            <p>A.P Model School</p>
            <span>98% | 2019 - 2020</span>
          </div>

        </div>
      </div>

    </div>
  );
}

export default About;