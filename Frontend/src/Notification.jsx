import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Notifications = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      bookReturned: e.target[0].value,
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/notification/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Book Returned notification saved successfully!");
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
        {/* Hero */}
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
                🔔 Notifications
              </h1>
              <p
                className="fs-5 mb-0"
                style={{ color: "#64748b" }}
              >
                Stay updated with library activities and alerts
              </p>
            </Card>
          </Col>
        </Row>

        {/* Notification Content */}
        <Row className="g-4 justify-content-center">
          {/* Static Notification */}
          <Col md={5}>
            <Card
              className="shadow-lg border-0 rounded-4 h-100 p-4"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff, #eef2ff)",
              }}
            >
              <h3
                className="fw-bold"
                style={{ color: "#2563eb" }}
              >
                📚 New Book Added
              </h3>
              <p style={{ color: "#475569" }}>
                "React Basics" has been added to the library.
              </p>
              <small style={{ color: "#94a3b8" }}>
                2 hours ago
              </small>
            </Card>
          </Col>

          {/* Dynamic Form */}
          <Col md={6}>
            <Card
              className="shadow-lg border-0 rounded-4 p-4"
              style={{
                background: "rgba(255,255,255,0.97)",
              }}
            >
              <h3
                className="fw-bold text-center mb-4"
                style={{ color: "#7c3aed" }}
              >
                ✅ Book Returned
              </h3>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Enter Book Returned Details"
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
                    Save Notification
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
                📚 Library Management System © 2026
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

export default Notifications;