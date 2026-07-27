import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 mt-5">
      <Container>
        <Row className="gy-4">

          {/* Logo */}
          <Col md={4}>
            <h2 className="text-warning fw-bold">🛒 ShopEasy</h2>
            <p className="text-light">
              ShopEasy is your trusted online shopping destination.
              We provide quality products with secure payment and
              fast delivery.
            </p>

            <div className="fs-3">
              <a href="https://facebook.com" className="text-light me-3">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="https://instagram.com" className="text-light me-3">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="https://twitter.com" className="text-light me-3">
                <i className="bi bi-twitter-x"></i>
              </a>

              <a href="https://youtube.com" className="text-light">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col md={4}>
            <h4 className="text-warning">Quick Links</h4>

            <ul className="list-unstyled">

              <li className="mb-2">
                <a href="/" className="text-light text-decoration-none">
                  Home
                </a>
              </li>

              <li className="mb-2">
                <a href="/categories" className="text-light text-decoration-none">
                  Categories
                </a>
              </li>

              <li className="mb-2">
                <a href="#" className="text-light text-decoration-none">
                  About
                </a>
              </li>

              <li className="mb-2">
                <a href="#" className="text-light text-decoration-none">
                  Contact
                </a>
              </li>

            </ul>
          </Col>

          {/* Contact */}
          <Col md={4}>
            <h4 className="text-warning">Contact Us</h4>

            <p>
              <i className="bi bi-geo-alt-fill me-2 text-warning"></i>
              Karachi, Pakistan
            </p>

            <p>
              <i className="bi bi-envelope-fill me-2 text-warning"></i>
              info@shopeasy.com
            </p>

            <p>
              <i className="bi bi-telephone-fill me-2 text-warning"></i>
              +92 300 1234567
            </p>
          </Col>

        </Row>

        <hr className="border-secondary mt-4" />

        <div className="text-center pb-3">
          © 2026 <span className="text-warning">ShopEasy</span>. All Rights Reserved.
        </div>

      </Container>
    </footer>
  );
}

export default Footer;