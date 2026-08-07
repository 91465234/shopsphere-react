import "./Hero.css";
import { useNavigate } from "react-router-dom";
import herobanner from "../../assets/images/herobanner.png";
import { FaArrowRight } from "react-icons/fa";
const Hero = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/products");
  };

  return (
    <section className="hero" style={{ backgroundImage: `url(${herobanner})` }}>
      <div className="hero-content">
        <h1>
          Discover your next <br />
          favourite product
        </h1>
        <p>
          Elevate your everyday shopping with carefully curated products,
          timeless style, and exceptional quality.
        </p>
        <button className="hero-btn" onClick={handleClick}>
          SHOP NOW <FaArrowRight/>
        </button>
      </div>
    </section>
  );
};

export default Hero;
