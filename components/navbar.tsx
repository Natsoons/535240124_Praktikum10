'use client'
import { use } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavigationBar() {
    return (
        <Navbar expand="lg" className="navbar-custom" sticky="top">
            <Container>
                <Navbar.Brand href="#" className="fw-bold fs-3">
                    Tec<span style={{color: '#e74c3c'}}>Wak</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav className="ms-auto my-2 my-lg-0 gap-3 fw-medium" navbarScroll>
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#about">Services</Nav.Link>
                        <Nav.Link href="#work">Our Work</Nav.Link>
                        <Nav.Link href="#contact">Contact</Nav.Link>
                    </Nav>    
                    <Button variant="danger" className="ms-lg-3 rounded-pill px-4 shadow-sm">
                        Get Started
                    </Button>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default NavigationBar;