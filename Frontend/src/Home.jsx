import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Navbar,
  Nav,
  Badge,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Add Books",
      text: "Store and manage all your books efficiently.",
      route: "/manage-books",
      btn: "Manage",
      img: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d",
      tag: "Admin",
    },
    {
      title: "View Records",
      text: "Track issued and returned books easily.",
      route: "/view-records",
      btn: "View",
      img: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
      tag: "Reports",
    },
    {
      title: "Search Books",
      text: "Quickly find books using smart search.",
      route: "/search-books",
      btn: "Search",
      img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
      tag: "Tools",
    },
  ];

  return (
    <div
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e293b 45%, #334155 100%)",
        minHeight: "100vh",
      }}
    >
      {/* Navbar */}
      <Navbar
        expand="lg"
        className="py-3"
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <Container>
          <Navbar.Brand
            className="fw-bold fs-4"
            style={{ color: "#f8fafc" }}
          >
            📚 Smart Library
          </Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link
              onClick={() => navigate("/")}
              className="fw-semibold"
              style={{ color: "#e2e8f0" }}
            >
              Made in Tamil Nadu
            </Nav.Link>
            <Nav.Link
              onClick={() => navigate("/")}
              className="fw-semibold"
              style={{ color: "#93c5fd" }}
            >
              Chennai
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <Container className="py-5">
        <Row className="align-items-center g-5">
          <Col md={6}>
            <Badge
              className="mb-3 px-3 py-2 rounded-pill border-0"
              style={{
                background:
                  "linear-gradient(135deg, #38bdf8, #6366f1)",
                color: "white",
              }}
            >
              Modern Library Experience
            </Badge>

            <h1
              className="display-4 fw-bold"
              style={{ color: "#f8fafc" }}
            >
              Welcome to Smart Library
            </h1>

            <p
              className="lead mt-3"
              style={{ color: "#cbd5e1" }}
            >
              A complete digital solution to manage books, records, and
              knowledge with ease.
            </p>

            <Button
              size="lg"
              className="rounded-pill px-4 mt-3 border-0 fw-semibold"
              style={{
                background:
                  "linear-gradient(135deg, #f59e0b, #ef4444)",
                color: "white",
                boxShadow: "0 8px 20px rgba(239,68,68,0.35)",
              }}
              onClick={() => navigate("/manage-books")}
            >
              Get Started
            </Button>
          </Col>

          <Col md={6}>
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
              alt="library"
              className="img-fluid rounded-4 shadow-lg"
              style={{
                border: "4px solid rgba(255,255,255,0.15)",
              }}
            />
          </Col>
        </Row>
      </Container>

      {/* Cards Section */}
      <Container className="pb-5">
        <Row className="g-4">
          {features.map((item, index) => (
            <Col md={4} key={index}>
              <Card
                className="h-100 border-0 rounded-4 overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.95)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
                }}
              >
                <Card.Img
                  variant="top"
                  src={item.img}
                  style={{ height: "230px", objectFit: "cover" }}
                />

                <Card.Body className="d-flex flex-column p-4">
                  <Badge
                    className="mb-3 align-self-start rounded-pill px-3 py-2 border-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #8b5cf6, #ec4899)",
                      color: "white",
                    }}
                  >
                    {item.tag}
                  </Badge>

                  <Card.Title
                    className="fw-bold fs-4"
                    style={{ color: "#0f172a" }}
                  >
                    {item.title}
                  </Card.Title>

                  <Card.Text
                    className="flex-grow-1"
                    style={{ color: "#64748b" }}
                  >
                    {item.text}
                  </Card.Text>

                  <Button
                    className="rounded-pill mt-3 border-0 fw-semibold"
                    style={{
                      background:
                        "linear-gradient(135deg, #38bdf8, #2563eb)",
                      color: "white",
                    }}
                    onClick={() => navigate(item.route)}
                  >
                    {item.btn}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Footer Section */}
      <div
        className="mt-5 pt-5 pb-4"
        style={{
          background:
            "linear-gradient(135deg, #111827, #1e293b)",
          color: "white",
        }}
      >
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <h4 className="fw-bold" style={{ color: "#93c5fd" }}>
                📚 Smart Library
              </h4>
              <p style={{ color: "#cbd5e1" }}>
                Smart Library is a modern digital platform designed to
                simplify book management, reader tracking, and library
                operations.
              </p>
            </Col>

            <Col md={4}>
              <h5 className="fw-bold" style={{ color: "#fbbf24" }}>
                Our Services
              </h5>
              <ul
                className="list-unstyled"
                style={{ color: "#e2e8f0" }}
              >
                <li>✔ Book Management</li>
                <li>✔ Record Tracking</li>
                <li>✔ Smart Search Tools</li>
                <li>✔ Reader Support</li>
              </ul>
            </Col>

            <Col md={4}>
              <h5 className="fw-bold" style={{ color: "#f472b6" }}>
                Contact Us
              </h5>
              <p className="mb-1">📍 Chennai, India</p>
              <p className="mb-1">📧 support@smartlibrary.com</p>
              <p className="mb-1">📞 +91 98765 43210</p>
              <p>⏰ Mon - Sat | 9 AM - 6 PM</p>
            </Col>
          </Row>

          <hr
            className="my-4"
            style={{ borderColor: "rgba(255,255,255,0.2)" }}
          />

          <div className="text-center">
            <p className="mb-0" style={{ color: "#94a3b8" }}>
              © 2026 Smart Library System | All Rights Reserved
            </p>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Home;