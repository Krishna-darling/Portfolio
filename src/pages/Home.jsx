import "./Home.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Home() {

  const navigate = useNavigate();

  // 🔥 Typing Animation
  const texts = ["Open Source Learner", "Full Stack Developer", "Java Developer"];
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const typing = setTimeout(() => {
      if (charIndex < texts[textIndex].length) {
        setDisplayText((prev) => prev + texts[textIndex][charIndex]);
        setCharIndex(charIndex + 1);
      } else {
        setTimeout(() => {
          setDisplayText("");
          setCharIndex(0);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }, 1500);
      }
    }, 80);

    return () => clearTimeout(typing);
  }, [charIndex, textIndex]);

  return (
    <div className="hero">

      {/* LEFT SIDE */}
      <div className="hero-left">

        <h2>Good Evening 🌙</h2>

        <h1>
          I'M <span className="highlight">ANKE CHINNI KRISHNA</span>
        </h1>

        {/* 🔥 Typing Text */}
        <h3 className="typing">{displayText}|</h3>

        <p>
          Building scalable & modern web applications 🚀
        </p>

        {/* BUTTONS */}
        <div className="buttons">

          <button className="hire">Hire Me</button>

          <button 
            className="resume"
            onClick={() => window.open("/resume.pdf")}
          >
            Resume
          </button>

          {/* ADMIN BUTTON */}
          <button 
            className="admin-btn"
             onClick={() => navigate("/login")}
          >
              Admin Login 🔐
          </button>

        </div>

        {/* 🔥 SOCIAL LINKS */}
        <div className="socials">
          <a href="https://github.com/Krishna-darling" target="_blank">
            <FaGithub />
          </a>

          <a href="https://www.linkedin.com/feed/update/urn:li:activity:7300447340039938048/" target="_blank">
            <FaLinkedin />
          </a>
        </div>

        {/* 🔥 STATS */}
        <div className="stats">
          <div>
            <h4>3+</h4>
            <p>Projects</p>
          </div>

          <div>
            <h4>5+</h4>
            <p>Technologies</p>
          </div>

          <div>
            <h4>1+</h4>
            <p>Years Learning</p>
          </div>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="hero-right">
        <img src="/profile.JPG" alt="profile" />
      </div>

      {/* 🔥 SCROLL INDICATOR */}
      <div className="scroll-down">
        ↓ Scroll
      </div>

    </div>
  );
}

export default Home;