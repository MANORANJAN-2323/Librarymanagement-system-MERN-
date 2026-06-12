import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Alert,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const ViewRecords = () => {
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/books")
      .then((res) => {
        if (res.data.success) {
          setBooks(res.data.data);
        } else {
          setMessage("No records found");
        }
      })
      .catch((error) => {
        console.error("Fetch Error:", error);

        if (error.response) {
          setMessage(error.response.data.message || "Server error");
        } else if (error.request) {
          setMessage("Cannot connect to backend server");
        } else {
          setMessage("Something went wrong");
        }
      });
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eef2f3, #d9e4f5)",
        padding: "40px 0",
      }}
    >
      <Container>
        <Row className="justify-content-center mb-4">
          <Col md={10}>
            <Card className="shadow-lg border-0 rounded-4 p-4 text-center">
              <h2 className="fw-bold text-dark">📚 Library Records</h2>
              <p className="text-muted mb-0">
                Browse all available books in your collection
              </p>
            </Card>
          </Col>
        </Row>

        {message && (
          <Row className="justify-content-center mb-4">
            <Col md={8}>
              <Alert variant="warning" className="text-center">
                {message}
              </Alert>
            </Col>
          </Row>
        )}

        <Row className="g-4">
          {books.map((book) => (
            <Col md={6} lg={4} key={book._id}>
              <Card className="h-100 shadow border-0 rounded-4">
                <Card.Body className="text-center">
                  <h4 className="fw-bold text-dark">{book.title}</h4>
                  <p className="text-secondary mb-2">
                    <strong>Author:</strong> {book.author}
                  </p>
                  <p className="text-secondary">
                    <strong>Category:</strong> {book.category}
                  </p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-5">
          <Button
            variant="dark"
            className="rounded-pill px-5"
            onClick={() => navigate("/")}
          >
            ← Back to Home
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default ViewRecords;