import { Container, Card, Button } from "react-bootstrap";

function Cart() {
  return (
    <Container className="my-5">
      <Card className="shadow-lg border-0 rounded-4 p-5 text-center">
        <h1 className="mb-3">🛒 Shopping Cart</h1>

        <h4>Your cart is empty.</h4>

        <p className="text-muted">
          Add some products to your cart and they will appear here.
        </p>

        <Button variant="primary" href="/products">
          Continue Shopping
        </Button>
      </Card>
    </Container>
  );
}

export default Cart;