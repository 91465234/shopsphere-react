import "./Hero.css"
import { useNavigate } from "react-router-dom"

const Hero = () => {
  const navigate = useNavigate()
  const handleClick = ()=>{
    navigate("/products")
  }
  
  return (
    <section className='hero'>
      <div className="hero-content">
        <h1>Discover your next favourite product</h1>
        <p>Shop the latest trends with amazing deals and fast delivery, all in
          one place.</p>
          <button className='hero-btn' onClick={handleClick}>Shop Now</button>
      </div>
    </section>
  )
}

export default Hero
