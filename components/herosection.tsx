"use client"
import Carousel from 'react-bootstrap/Carousel';
import { Button } from 'react-bootstrap';

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title: "Innovate Your Business",
            subtitle: "We help you build digital solutions that matter.",
            imageUrl: "/images/5.JPG",
        },
        {
            title: "Design Meets Technology",
            subtitle: "Creating seamless experiences for your customers.",
            imageUrl: "/images/6.JPG",
        },
        {
            title: "Grow Without Limits",
            subtitle: "Scalable strategies for modern enterprises.",
            imageUrl: "/images/7.jpg",
        },
    ]

    return (
        <Carousel fade interval={4000} nextLabel="" prevLabel="">
            {slides.map((slide, index) => (
                <Carousel.Item key={index}>
                    <div 
                        style={{
                            backgroundImage:`url(${slide.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "85vh",
                            position: "relative"
                        }}>
                        <div style={{
                            position: 'absolute',
                            top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.5)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <div className="text-center text-white px-3" style={{maxWidth: '800px'}}>
                                <h1 className="display-3 fw-bold mb-3">{slide.title}</h1>
                                <p className="lead mb-4 fs-4">{slide.subtitle}</p>
                                <Button variant="primary" size="lg" className="px-5 rounded-pill me-2">Explore</Button>
                                <Button variant="outline-light" size="lg" className="px-5 rounded-pill">Contact</Button>
                            </div>
                        </div>
                    </div>
                </Carousel.Item>
            ))}
        </Carousel>
    )
}

export default HeroSection;