import { useEffect, useState } from "react";
import "./Hero.css";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiInstagram } from "react-icons/si";

const scrollItems = [
  "Frontend Developer",
  "•",
  "React Specialist",
  "•",
  "UI Engineer",
  "•",
  "Performance Focused",
  "•",
];

export default function Hero({ imageSrc }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const localTime = new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Karachi",
      });

      setTime(localTime);
    };

    update();
    const timer = setInterval(update, 60_000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-glow" />

      <nav className="hero-nav">
        <a className="logo" href="#" aria-label="Go to top of page">
          <div className="logo-icon">S</div>
          Shahzaib Khan
        </a>

        <ul className="nav-links" aria-label="Primary navigation">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Work</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <div className="time-badge">
          <div className="time-dot" />
          {time || "12:00 AM"}, Karachi
        </div>
      </nav>

      <div className="hero-grid">
        <div className="hero-left">
          <div className="hello-tag">
            <div className="hello-dot" />
            Hello - I am Shahzaib Khan
          </div>

          <h1 className="hero-title">
            Web
            <br />
            <span className="line2">Developer</span>
          </h1>

          <p className="hero-intro">
            I build clean and scalable interfaces with a focus on usability, performance, and maintainable code.

          </p>
<div className="social-row">
            <a href="https://github.com/ShahzaibKhaan" target="_blank" rel="noreferrer" aria-label="GitHub">
              <SiGithub />
            </a>
            <a href="https://www.linkedin.com/in/shahzaib-khan-16b8a227a/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="https://www.facebook.com/ShahzebKhanZaada" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/shahzebkhanzaada/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <SiInstagram />
            </a>
          </div>
          
        </div>

        <div className="hero-center">
          <div className="person-wrap">
            <div className="person-stage">
              {imageSrc ? (
                <img className="person-image" src={imageSrc} alt="Portrait of Shahzaib Khan" />
              ) : (
                <svg className="person-placeholder-svg" viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg">
                  <ellipse cx="100" cy="90" rx="55" ry="65" fill="rgba(255,255,255,0.2)" />
                  <path d="M20 400 Q20 240 100 210 Q180 240 180 400 Z" fill="rgba(255,255,255,0.12)" />
                </svg>
              )}
            </div>
            <div className="like-badge">
              OPEN TO <span>FREELANCE WORK</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <p className="desc-text">
                      </p>
          <a href="#contact" className="touch-btn" aria-label="Jump to contact section">
            <span className="touch-arrow">↗</span>
            <svg className="spin-svg" viewBox="0 0 100 100" aria-hidden="true">
              <defs>
                <path id="cp" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text>
                <textPath href="#cp" style={{ fontSize: "8px", fill: "rgba(255,255,255,0.45)", letterSpacing: "3px" }}>
                  GET IN TOUCH • GET IN TOUCH •{" "}
                </textPath>
              </text>
            </svg>
          </a>
          
        </div>
      </div>

      <div className="bottom-bar" aria-hidden="true">
        <div className="scroll-track">
          {[...scrollItems, ...scrollItems].map((item, i) =>
            item === "•" ? (
              <span key={i} className="scroll-dot">
                •
              </span>
            ) : (
              <span key={i} className="scroll-item">
                {item}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
