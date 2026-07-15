import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>ShopSphere</h3>
        <p>Your one-stop destination for online shopping.</p>

        <p className="copyright">
          @{new Date().getFullYear()} ShopSphere. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
