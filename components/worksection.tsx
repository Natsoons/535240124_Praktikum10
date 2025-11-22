'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {
    const works = [
        { title: "E-Commerce Platform", desc: "A full-featured shopping platform.", img: "/images/1.jpg" },
        { title: "Company Profile", desc: "Corporate identity for a law firm.", img: "/images/2.jpg" },
        { title: "SaaS Dashboard", desc: "Analytics dashboard for startups.", img: "/images/3.jpg" },
    ];

    return (
        <Container className="py-5" id="work">
            <Row className='mb-5'>
                <Col md={12} className="text-center text-white">
                    <h2 className="section-title fw-bold" style={{color: 'white'}}>Our Recent Work</h2>
                    <p className="text-light">Projects we have delivered with passion</p>
                </Col>
            </Row>
            <Row>
                {works.map((work, index) => (
                    <Col md={4} className="mb-4" key={index}>
                        <Card className="h-100 hover-card border-0 shadow-sm">
                            <div style={{height: '200px', overflow: 'hidden'}}>
                                <Card.Img variant="top" src={work.img} style={{objectFit: 'cover', height: '100%'}} />
                            </div>
                            <Card.Body>
                                <Card.Title className="fw-bold text-dark">{work.title}</Card.Title>
                                <Card.Text className="text-muted">
                                    {work.desc}
                                </Card.Text>
                                <Button variant="outline-primary" className="mt-2 w-100">View Case Study</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default WorkSection;