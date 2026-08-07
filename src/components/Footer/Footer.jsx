import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">Shop<span>Sphere</span></h2>

        <p className="footer-text">
          Discover quality products with a seamless shopping experience.
        </p>

        <p className="copyright">
          @{new Date().getFullYear()} ShopSphere. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
