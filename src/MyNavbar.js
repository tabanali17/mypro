import React from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";

function MyNavbar() {
  return (
    <Navbar
      expand="lg"
      className="netflix-navbar"
      sticky="top"
    >
      <Container fluid>
        <Navbar.Brand href="/" className="netflix-logo">
          NETFLIX
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="mx-auto navbar-links">
            <Nav.Link href="/">Home</Nav.Link>

            <Nav.Link href="#hollywood">
              Hollywood
            </Nav.Link>

            <Nav.Link href="#bollywood">
              Bollywood
            </Nav.Link>

            <Nav.Link href="#lollywood">
              Lollywood
            </Nav.Link>

            <Nav.Link href="/add-movie">
              Add Movie
            </Nav.Link>
          </Nav>

          <Button className="signin-btn">
            Sign In
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;