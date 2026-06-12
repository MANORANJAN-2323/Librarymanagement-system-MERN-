import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const SearchBooks = () => {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSearch = async () => {
    try {
      if (!query.trim()) {
        setMessage("Please enter a book title");
        setBooks([]);
        return;
      }

      const res = await axios.get(
        `http://localhost:5000/api/books/search?query=${query}`
      );

      if (res.data.success) {
        setBooks(res.data.data);

        if (res.data.data.length === 0) {
          setMessage("No books found");
        } else {
          setMessage("");
        }
      }
    } catch (error) {
      console.error("Search Error:", error);

      if (error.response) {
        setMessage(error.response.data.message || "Server error");
      } else if (error.request) {
        setMessage("Cannot connect to backend server");
      } else {
        setMessage("Something went wrong");
      }

      setBooks([]);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eef2f3, #d9e4f5)",
        padding: "40px 0",
      }}
    >
      <Container>
        {/* Header */}
        <Row className="justify-content-center mb-4">
          <Col md={10} lg={8}>
            <Card className="shadow-lg border-0 rounded-4 p-4 text-center">
              <h2 className="fw-bold text-dark">🔍 Search Books</h2>
              <p className="text-muted mb-0">
                Find your favorite books quickly and easily
              </p>
            </Card>
          </Col>
        </Row>

        {/* Search Box */}
        <Row className="justify-content-center mb-4">
          <Col md={10} lg={8}>
            <Card className="shadow border-0 rounded-4 p-4">
              <Form>
                <Row className="g-3">
                  <Col md={9}>
                    <Form.Control
                      type="text"
                      placeholder="Enter title..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </Col>
                  <Col md={3}>
                    <Button
                      variant="dark"
                      className="w-100 rounded-pill"
                      onClick={handleSearch}
                    >
                      Find
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card>
          </Col>
        </Row>

        {/* Message */}
        {message && (
          <Row className="justify-content-center mb-4">
            <Col md={8}>
              <Alert variant="warning" className="text-center">
                {message}
              </Alert>
            </Col>
          </Row>
        )}

        {/* Results */}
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

        {/* Back Button */}
        <div className="text-center mt-5">
          <Button
            variant="outline-dark"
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

export default SearchBooks;