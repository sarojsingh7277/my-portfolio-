import hero from "../assets/hero.png";
import "./Hero.css";

function Hero() {

  const github = () => {
    window.open("https://github.com/sarojsingh7277", "_blank");
  };

  const linkedin = () => {
    window.open("https://www.linkedin.com/in/sarojsingh7277/", "_blank");
  };

  const resume = () => {
    window.open("/Saroj_Singh_Resume.pdf", "_blank");
  };

  return (
    <section className="hero" id="hero">

      <img src={hero} alt="Saroj Singh" className="hero-image" />

      <h1>Saroj Singh</h1>

      <h3>Data Science & AI Enthusiast</h3>

      <p>
        B.Tech Computer Science Engineering student passionate about
        Machine Learning, Artificial Intelligence, Data Science, and Web Development.
      </p>

      <div className="hero-buttons">
        <button onClick={resume}>Download Resume</button>
        <button onClick={github}>GitHub</button>
        <button onClick={linkedin}>LinkedIn</button>
      </div>

    </section>
  );
}

export default Hero;