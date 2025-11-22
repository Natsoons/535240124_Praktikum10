"use client";
import { Container, Row, Col, Card } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';

function ServiceSection() {
    const services = [
        { icon: "bi-laptop", title: "Web Development", desc: "Building responsive and fast websites using Next.js." },
        { icon: "bi-phone", title: "Mobile Apps", desc: "Cross-platform mobile applications for iOS and Android." },
        { icon: "bi-graph-up-arrow", title: "Digital Marketing", desc: "Grow your audience with SEO and social media strategies." }
    ];

    return (
        <Container className='my-5 py-5' id="about">
            <Row className="mb-5 text-center">
                <Col>
                    <h2 className="section-title">Our Services</h2>
                    <p className="text-muted">What we can do for you</p>
                </Col>
            </Row>
            <Row>
                {services.map((svc, index) => (
                    <Col md={4} className="mb-4" key={index}>
                        <Card className="h-100 text-center border-0 shadow-sm p-4 hover-card">
                            <div className="mb-3 text-primary">
                                <i className={`bi ${svc.icon}`} style={{fontSize: '3rem'}}></i>
                            </div>
                            <Card.Body>
                                <h4 className="fw-bold mb-3">{svc.title}</h4>
                                <Card.Text className="text-secondary">{svc.desc}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default ServiceSection;