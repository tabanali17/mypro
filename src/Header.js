import Carousel from "react-bootstrap/Carousel";

function Header() {
  return (
    <Carousel
      fade
      controls
      indicators
      interval={3000}   // 3 seconds ke baad slide change hogi
      pause={false}     // Mouse hover par bhi stop nahi hogi
    >
      <Carousel.Item>
        <div className="slider-box bg-primary text-white">
          <h1>First Slide</h1>
          <p>Movie World</p>
        </div>

        <Carousel.Caption>
          <h3>First Slide</h3>
          <p>Welcome to Movie World</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <div className="slider-box bg-danger text-white">
          <h1>Second Slide</h1>
          <p>Hollywood Movies</p>
        </div>

        <Carousel.Caption>
          <h3>Second Slide</h3>
          <p>Best Hollywood Collection</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <div className="slider-box bg-dark text-white">
          <h1>Third Slide</h1>
          <p>Bollywood & Lollywood</p>
        </div>

        <Carousel.Caption>
          <h3>Third Slide</h3>
          <p>Watch Unlimited Movies</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Header;