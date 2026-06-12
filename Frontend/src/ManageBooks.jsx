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

const ManageBooks = () => {
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    category: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleAddBook = async () => {
    try {
      if (!bookData.title || !bookData.author || !bookData.category) {
        setMessage("Please fill all fields");
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/books/add",
        bookData
      );

      if (res.data.success) {
        setMessage("Book saved successfully!");

        setBookData({
          title: "",
          author: "",
          category: "",
        });
      }
    } catch (error) {
      console.error("Full Error:", error);

      if (error.response) {
        setMessage(error.response.data.message || "Server error");
      } else if (error.request) {
        setMessage("Cannot connect to backend server");
      } else {
        setMessage("Something went wrong");
      }
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eef2f3, #d9e4f5)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
              <Row className="g-0">
                {/* Left Panel */}
                <Col
                  md={5}
                  className="text-white d-flex flex-column justify-content-center p-4"
                  style={{
                    background:
                      "linear-gradient(135deg, #0f172a, #1e293b)",
                  }}
                >
                  <h2 className="fw-bold">Add New Book</h2>
                  <p className="opacity-75">
                    Keep your library updated with fresh entries.
                  </p>
                </Col>

                {/* Right Panel */}
                <Col md={7} className="p-4 bg-white">
                  <h4 className="fw-bold mb-4 text-dark">
                    Book Information
                  </h4>

                  <Form>
                    <Form.Group className="mb-3">
                      <Form.Control
                        type="text"
                        placeholder="Title"
                        value={bookData.title}
                        onChange={(e) =>
                          setBookData({
                            ...bookData,
                            title: e.target.value,
                          })
                        }
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Control
                        type="text"
                        placeholder="Author"
                        value={bookData.author}
                        onChange={(e) =>
                          setBookData({
                            ...bookData,
                            author: e.target.value,
                          })
                        }
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Control
                        type="text"
                        placeholder="Category"
                        value={bookData.category}
                        onChange={(e) =>
                          setBookData({
                            ...bookData,
                            category: e.target.value,
                          })
                        }
                      />
                    </Form.Group>

                    <Button
                      variant="dark"
                      className="w-100 rounded-pill"
                      onClick={handleAddBook}
                    >
                      Save Book
                    </Button>
                  </Form>

                  {message && (
                    <Alert
                      variant={
                        message.includes("success")
                          ? "success"
                          : "danger"
                      }
                      className="mt-3"
                    >
                      {message}
                    </Alert>
                  )}

                  <div className="text-center mt-3">
                    <Button
                      variant="outline-secondary"
                      className="rounded-pill px-4"
                      onClick={() => navigate("/")}
                    >
                      ← Back to Home
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ManageBooks;