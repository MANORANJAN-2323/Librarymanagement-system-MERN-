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

const Aboutus = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target[0].value,
      rating: e.target[1].value,
      message: e.target[2].value,
    };

    try {
      const response = await fetch("http://localhost:5000/api/feedback/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Feedback submitted successfully!");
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
              className="border-0 rounded-4 text-center p-5 shadow-lg"
              style={{
                background: "rgba(255,255,255,0.95)",
              }}
            >
              <h1
                className="fw-bold"
                style={{ color: "#0f172a" }}
              >
                📚 Library Management System
              </h1>
              <p
                className="fs-5 mb-0"
                style={{ color: "#64748b" }}
              >
                Smart way to manage books, readers, and library operations
              </p>
            </Card>
          </Col>
        </Row>

        {/* About Sections */}
        <Row className="g-4">
          <Col md={6}>
            <Card
              className="h-100 border-0 rounded-4 p-4 shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff, #f8fafc)",
              }}
            >
              <h3
                className="fw-bold"
                style={{ color: "#2563eb" }}
              >
                📖 Who We Are
              </h3>
              <p style={{ color: "#475569" }}>
                Our Library Management System is designed to simplify and
                automate the process of managing books, users, and
                transactions. It helps librarians efficiently track
                available books, manage records, and improve user
                experience.
              </p>
            </Card>
          </Col>

          <Col md={6}>
            <Card
              className="h-100 border-0 rounded-4 p-4 shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff, #eef2ff)",
              }}
            >
              <h3
                className="fw-bold"
                style={{ color: "#7c3aed" }}
              >
                🎯 Our Mission
              </h3>
              <p style={{ color: "#475569" }}>
                To provide a modern, user-friendly platform that enhances
                the efficiency of libraries and makes book management
                seamless and accessible for everyone.
              </p>
            </Card>
          </Col>

          <Col md={6}>
            <Card
              className="h-100 border-0 rounded-4 p-4 shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff, #fef3c7)",
              }}
            >
              <h3
                className="fw-bold"
                style={{ color: "#d97706" }}
              >
                ⚙️ Features
              </h3>
              <ListGroup variant="flush">
                <ListGroup.Item
                  style={{ background: "transparent", color: "#334155" }}
                >
                  📚 Add, update, and delete books
                </ListGroup.Item>
                <ListGroup.Item
                  style={{ background: "transparent", color: "#334155" }}
                >
                  👥 Manage users and records
                </ListGroup.Item>
                <ListGroup.Item
                  style={{ background: "transparent", color: "#334155" }}
                >
                  🔍 Search and filter books easily
                </ListGroup.Item>
                <ListGroup.Item
                  style={{ background: "transparent", color: "#334155" }}
                >
                  📊 Track availability and stock
                </ListGroup.Item>
                <ListGroup.Item
                  style={{ background: "transparent", color: "#334155" }}
                >
                  🖥️ Simple and intuitive interface
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>

          <Col md={6}>
            <Card
              className="h-100 border-0 rounded-4 p-4 shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff, #fce7f3)",
              }}
            >
              <h3
                className="fw-bold"
                style={{ color: "#db2777" }}
              >
                💡 Why Choose Us?
              </h3>
              <p style={{ color: "#475569" }}>
                Our system is built with simplicity and efficiency in
                mind. Whether you're managing a small library or a large
                collection, our solution ensures smooth operations with
                minimal effort.
              </p>
            </Card>
          </Col>
        </Row>

        {/* Feedback Section */}
        <Row className="justify-content-center mt-5">
          <Col lg={8}>
            <Card
              className="border-0 rounded-4 p-4 shadow-lg"
              style={{
                background: "rgba(255,255,255,0.96)",
              }}
            >
              <h3
                className="fw-bold text-center mb-4"
                style={{ color: "#0f172a" }}
              >
                📝 Feedback
              </h3>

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
                  <Form.Select
                    required
                    style={{
                      borderRadius: "12px",
                      border: "1px solid #cbd5e1",
                      padding: "12px",
                    }}
                  >
                    <option value="">Rate Us</option>
                    <option value="5">⭐⭐⭐⭐⭐</option>
                    <option value="4">⭐⭐⭐⭐</option>
                    <option value="3">⭐⭐⭐</option>
                    <option value="2">⭐⭐</option>
                    <option value="1">⭐</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Share your feedback..."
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
                    }}
                  >
                    Submit
                  </Button>
                </div>
              </Form>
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

export default Aboutus;