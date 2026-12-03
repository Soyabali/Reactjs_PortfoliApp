import profileImg from "../assets/profile.jpg";
import "./Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-grid">

        {/* Left Content */}
        <div className="hero-text">
          <h1>Soyab Ali</h1>
          <p className="hero-role">Full Stack Developer | Computer Vision Engineer</p>
          <p className="hero-tagline">
            Building ANPR &amp; AI vision systems, web platforms and mobile apps.
          </p>
          <button className="hero-btn">View My Work</button>
        </div>

        {/* Right Decorative Card */}
        <div className="hero-image">
          <img src={profileImg} alt="Soyab Ali" className="profile-img" />
        </div>

      </div>
    </section>
  );
};

export default Hero;