import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Product() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "$800",
      img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    },
    {
      id: 2,
      name: "Headphones",
      price: "$120",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 3,
      name: "Smart Watch",
      price: "$250",
      img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500",
    },
    {
      id: 4,
      name: "Camera",
      price: "$650",
      img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    },
    {
      id: 5,
      name: "Keyboard",
      price: "$60",
      img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500",
    },
    {
      id: 6,
      name: "Gaming Mouse",
      price: "$40",
      img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    },
  ];

  return (
    <>
      {/* Featured Products */}
      <Container className="my-5">
        <h2 className="text-center mb-5">Featured Products</h2>

        <Row>
          {products.map((product) => (
            <Col md={4} className="mb-4" key={product.id}>
              <Card className="shadow-lg h-100 border-0 rounded-4">
                <Card.Img
                  variant="top"
                  src={product.img}
                  style={{ height: "250px", objectFit: "cover" }}
                />

                <Card.Body className="text-center">
                  <Card.Title>{product.name}</Card.Title>

                  <h5 className="text-success">{product.price}</h5>

                  <Button variant="warning" className="me-2">
                    Add to Cart
                  </Button>

                  <Button variant="primary">Buy Now</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Why Choose Us */}
      <Container className="my-5">
        <h2 className="text-center fw-bold mb-4">Why Choose Us</h2>

        <Row className="text-center">
          <Col md={4} className="mb-4">
            <Card className="shadow border-0 h-100 p-4">
              <h1>🚚</h1>
              <h4>Free Delivery</h4>
              <p>Free shipping on all orders above $100.</p>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="shadow border-0 h-100 p-4">
              <h1>💳</h1>
              <h4>Secure Payment</h4>
              <p>100% secure and trusted payment methods.</p>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="shadow border-0 h-100 p-4">
              <h1>⭐</h1>
              <h4>Quality Products</h4>
              <p>Premium quality products at affordable prices.</p>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Product;