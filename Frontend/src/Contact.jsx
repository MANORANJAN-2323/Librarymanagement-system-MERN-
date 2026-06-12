import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  ListGroup,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Contact = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target[0].value,
      email: e.target[1].value,
      message: e.target[2].value,
    };

    try {
      const response = await fetch("http://localhost:5000/api/contact/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Message sent successfully!");
        e.target.reset();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e293b 45%, #334155 100%)",
        padding: "40px 0",
      }}
    >
      <Container>
        {/* Hero Section */}
        <Row className="justify-content-center mb-5">
          <Col lg={10}>
            <Card
              className="shadow-lg border-0 rounded-4 text-center p-5"
              style={{
                background: "rgba(255,255,255,0.95)",
              }}
            >
              <h1
                className="fw-bold"
                style={{ color: "#0f172a" }}
              >
                📞 Contact Us
              </h1>
              <p
                className="fs-5 mb-0"
                style={{ color: "#64748b" }}
              >
                We’re here to help you manage your library better
              </p>
            </Card>
          </Col>
        </Row>

        {/* Main Content */}
        <Row className="g-4">
          {/* Left Info */}
          <Col md={5}>
            <Card
              className="h-100 shadow-lg border-0 rounded-4 p-4"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff, #eef2ff)",
              }}
            >
              <h2
                className="fw-bold mb-3"
                style={{ color: "#2563eb" }}
              >
                Get in Touch
              </h2>
              <p style={{ color: "#475569" }}>
                If you have any questions or need support, feel free to
                reach out to us.
              </p>

              <ListGroup variant="flush" className="mt-3">
                <ListGroup.Item
                  style={{ background: "transparent", color: "#334155" }}
                >
                  📍 Location: Chennai, India
                </ListGroup.Item>
                <ListGroup.Item
                  style={{ background: "transparent", color: "#334155" }}
                >
                  📧 Email: librarysupport@gmail.com
                </ListGroup.Item>
                <ListGroup.Item
                  style={{ background: "transparent", color: "#334155" }}
                >
                  📞 Phone: +91 98765 43210
                </ListGroup.Item>
                <ListGroup.Item
                  style={{ background: "transparent", color: "#334155" }}
                >
                  ⏰ Working Hours: 9 AM – 6 PM
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>

          {/* Right Form */}
          <Col md={7}>
            <Card
              className="shadow-lg border-0 rounded-4 p-4"
              style={{
                background: "rgba(255,255,255,0.97)",
              }}
            >
              <h2
                className="fw-bold text-center mb-4"
                style={{ color: "#7c3aed" }}
              >
                Send a Message
              </h2>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Your Name"
                    required
                    style={{
                      borderRadius: "12px",
                      border: "1px solid #cbd5e1",
                      padding: "12px",
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control
                    type="email"
                    placeholder="Your Email"
                    required
                    style={{
                      borderRadius: "12px",
                      border: "1px solid #cbd5e1",
                      padding: "12px",
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control
                    as="textarea"
                    rows={5}
                    placeholder="Your Message"
                    required
                    style={{
                      borderRadius: "12px",
                      border: "1px solid #cbd5e1",
                      padding: "12px",
                    }}
                  />
                </Form.Group>

                <div className="text-center">
                  <Button
                    type="submit"
                    className="rounded-pill px-5 border-0 fw-semibold"
                    style={{
                      background:
                        "linear-gradient(135deg, #38bdf8, #6366f1)",
                      color: "white",
                      boxShadow: "0 8px 20px rgba(99,102,241,0.35)",
                    }}
                  >
                    Send Message
                  </Button>
                </div>
              </Form>
            </Card>
          </Col>
        </Row>

        {/* Footer */}
        <Row className="justify-content-center mt-5">
          <Col lg={10}>
            <Card
              className="border-0 shadow-sm rounded-4 text-center p-3"
              style={{
                background: "rgba(255,255,255,0.9)",
              }}
            >
              <p
                className="mb-0"
                style={{ color: "#64748b" }}
              >
                📚 Library Management System © 2026 | All Rights Reserved
              </p>
            </Card>
          </Col>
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

export default Contact;