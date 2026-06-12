import React, { useState } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
} from "react-router-dom";
import {
  Navbar,
  Nav,
  Container,
  Button,
  Row,
  Col,
  Card,
  Badge,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import ViewTable from "./ViewTable";
import Createuser from "./Createuser";
import Edituser from "./Edituser";

import Home from "./Home";
import Aboutus from "./Aboutus";
import Contact from "./Contact";
import Notification from "./Notification";
import ManageBooks from "./ManageBooks";
import ViewRecords from "./ViewRecords";
import SearchBooks from "./SearchBooks";

function App() {
  const details = [
    { id: 1, author: "A", bookname: "Abc", stock: "available", price: 200 },
    { id: 2, author: "B", bookname: "Bcd", stock: "available", price: 270 },
    { id: 3, author: "C", bookname: "Ade", stock: "available", price: 250 },
  ];

  const [reader, setreader] = useState(details);
  const [Edit, setEdit] = useState(false);
  const [showCrud, setShowCrud] = useState(false);

  const initialEditstate = {
    id: null,
    author: "",
    bookname: "",
    stock: "",
    price: "",
  };

  const [editreader1, seteditreader1] = useState(initialEditstate);

  const createreader = (reader2) => {
    reader2.id = Date.now();
    setreader([...reader, reader2]);
  };

  const deletereader = (id) => {
    setreader(reader.filter((r) => r.id !== id));
  };

  const editrow = (reader) => {
    setEdit(true);
    seteditreader1({
      id: reader.id,
      author: reader.author,
      bookname: reader.bookname,
      stock: reader.stock,
      price: reader.price,
    });
  };

  const updatereader = (id, updatedReader) => {
    setEdit(false);
    setreader(reader.map((r) => (r.id === id ? updatedReader : r)));
  };

  return (
    <BrowserRouter>
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 35%, #334155 100%)",
        }}
      >
        {/* Navbar */}
        <Navbar
          expand="lg"
          className="py-3"
          style={{
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <Container>
            <Navbar.Brand
              className="fw-bold fs-3"
              style={{ color: "#f8fafc" }}
            >
              📚 Library System
            </Navbar.Brand>

            <Navbar.Toggle
              aria-controls="navbar-nav"
              style={{ backgroundColor: "#f8fafc" }}
            />

            <Navbar.Collapse id="navbar-nav">
              <Nav className="ms-auto align-items-center gap-3">
                <Nav.Link
                  as={Link}
                  to="/"
                  className="fw-semibold"
                  style={{ color: "#e2e8f0" }}
                >
                  Home
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/aboutus"
                  className="fw-semibold"
                  style={{ color: "#e2e8f0" }}
                >
                  About Us
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/contact"
                  className="fw-semibold"
                  style={{ color: "#e2e8f0" }}
                >
                  Contact
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/notifications"
                  className="fw-semibold"
                  style={{ color: "#e2e8f0" }}
                >
                  Notification
                </Nav.Link>

                {!showCrud && (
                  <Button
                    className="rounded-pill px-4 border-0 fw-semibold"
                    style={{
                      background:
                        "linear-gradient(135deg, #38bdf8, #6366f1)",
                      color: "white",
                      boxShadow: "0 8px 20px rgba(99,102,241,0.4)",
                    }}
                    onClick={() => setShowCrud(true)}
                  >
                    Sign In / Sign Up
                  </Button>
                )}
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Main Pages */}
        {!showCrud && (
          <Container fluid className="px-0 py-4">
            <Container>
              <Card
                className="border-0 rounded-4 shadow-lg overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.95)",
                }}
              >
                <Card.Body className="p-4">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/manage-books" element={<ManageBooks />} />
                    <Route path="/view-records" element={<ViewRecords />} />
                    <Route path="/search-books" element={<SearchBooks />} />
                    <Route path="/aboutus" element={<Aboutus />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/notifications" element={<Notification />} />
                  </Routes>
                </Card.Body>
              </Card>
            </Container>
          </Container>
        )}

        {/* CRUD Section */}
        {showCrud && (
          <Container fluid className="py-5 px-4">
            <Row className="justify-content-center mb-5">
              <Col lg={11}>
                <Card
                  className="border-0 rounded-4 shadow-lg overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.97)",
                  }}
                >
                  <Row className="g-0">
                    {/* Left Panel */}
                    <Col
                      md={4}
                      className="d-flex flex-column justify-content-center text-white p-5"
                      style={{
                        background:
                          "linear-gradient(180deg, #6366f1, #8b5cf6, #ec4899)",
                      }}
                    >
                      <Badge
                        bg="light"
                        text="dark"
                        className="mb-3 px-3 py-2 rounded-pill"
                      >
                        Smart Library Dashboard
                      </Badge>

                      <h2 className="fw-bold mb-3">
                        {Edit ? "Update Book" : "Add Book"}
                      </h2>
                      <p className="opacity-75 fs-5">
                        Organize, track, and manage your books beautifully.
                      </p>
                    </Col>

                    {/* Right Panel */}
                    <Col md={8} className="p-5">
                      {Edit ? (
                        <>
                          <h3
                            className="fw-bold mb-4"
                            style={{ color: "#1e293b" }}
                          >
                            ✏ Edit Book Details
                          </h3>
                          <Edituser
                            editrow={editrow}
                            setEdit={setEdit}
                            editreader2={editreader1}
                            updatereader={updatereader}
                          />
                        </>
                      ) : (
                        <>
                          <h3
                            className="fw-bold mb-4"
                            style={{ color: "#1e293b" }}
                          >
                            ➕ Create New Book
                          </h3>
                          <Createuser visitor2={createreader} />
                        </>
                      )}
                    </Col>
                  </Row>
                </Card>
              </Col>
            </Row>

            {/* Records Table */}
            <Row className="justify-content-center">
              <Col lg={11}>
                <Card
                  className="border-0 rounded-4 shadow-lg"
                  style={{
                    background: "rgba(255,255,255,0.96)",
                  }}
                >
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <div>
                        <h3
                          className="fw-bold mb-1"
                          style={{ color: "#0f172a" }}
                        >
                          📖 Available Books
                        </h3>
                        <p className="text-muted mb-0">
                          Total Records: {reader.length}
                        </p>
                      </div>

                      <Button
                        className="rounded-pill px-4 border-0 fw-semibold"
                        style={{
                          background:
                            "linear-gradient(135deg, #f43f5e, #ef4444)",
                          color: "white",
                        }}
                        onClick={() => setShowCrud(false)}
                      >
                        ⬅ Back
                      </Button>
                    </div>

                    <ViewTable
                      visitor1={reader}
                      visitor3={deletereader}
                      editrow={editrow}
                    />
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;