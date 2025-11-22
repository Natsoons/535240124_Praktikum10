"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
    return (
        <footer id="footer" className="bg-dark text-light py-5">
            <Container>
                <Row className="gy-4">
                    <Col md={4}>
                        <h3 className="fw-bold">
                            Tec<span style={{color: '#e74c3c'}}>Wak</span>
                        </h3>
                        <p className="text-secondary">
                            We deliver innovative digital solutions to help your business grow. 
                            Trusted by leading companies worldwide.
                        </p>
                        <div className="d-flex gap-3 mt-3">
                            <a href="#" className="text-light fs-5"><i className="bi bi-facebook"></i></a>
                            <a href="#" className="text-light fs-5"><i className="bi bi-twitter-x"></i></a>
                            <a href="#" className="text-light fs-5"><i className="bi bi-instagram"></i></a>
                            <a href="#" className="text-light fs-5"><i className="bi bi-linkedin"></i></a>
                        </div>
                    </Col>

                    <Col md={2}>
                        <h5 className="fw-bold mb-3 text-white">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#home" className="text-decoration-none text-secondary hover-text-white">Home</a></li>
                            <li className="mb-2"><a href="#about" className="text-decoration-none text-secondary hover-text-white">Services</a></li>
                            <li className="mb-2"><a href="#work" className="text-decoration-none text-secondary hover-text-white">Portfolio</a></li>
                            <li className="mb-2"><a href="#contact" className="text-decoration-none text-secondary hover-text-white">Contact</a></li>
                        </ul>
                    </Col>

                    <Col md={2}>
                        <h5 className="fw-bold mb-3 text-white">Support</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-text-white">FAQ</a></li>
                            <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-text-white">Privacy Policy</a></li>
                            <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-text-white">Terms of Service</a></li>
                        </ul>
                    </Col>

                    <Col md={4}>
                        <h5 className="fw-bold mb-3 text-white">Stay Updated</h5>
                        <p className="text-secondary small">Subscribe to our newsletter for the latest tech trends.</p>
                        <Form>
                            <InputGroup className="mb-3">
                                <Form.Control 
                                    type="email" 
                                    placeholder="Enter your email" 
                                    className="newsletter-input bg-secondary text-white border-0"
                                />
                                <Button variant="danger">Subscribe</Button>
                            </InputGroup>
                        </Form>
                    </Col>
                </Row>

                <Row className="mt-5 pt-4 border-top border-secondary">
                    <Col className="text-center text-secondary">
                        <small>&copy; {new Date().getFullYear()} TecWak Solutions. All rights reserved.</small>
                    </Col>
                </Row>
            </Container>

            <style jsx global>{`
                .hover-text-white:hover {
                    color: white !important;
                    transition: color 0.3s ease;
                }
                
                /* Ini styling untuk placeholder agar warnanya abu-abu terang */
                .newsletter-input::placeholder {
                    color: #d1d1d1 !important;
                    opacity: 1;
                }
            `}</style>
        </footer>   
    )
}