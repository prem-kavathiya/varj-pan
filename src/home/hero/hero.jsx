import React from "react";
import Slider from "react-slick";
import "./hero.css";

import v1 from "../../assets/images/IMG-20251203-WA0008.jpg";
import v2 from "../../assets/images/IMG-20251203-WA0009.jpg";
import v3 from "../../assets/images/IMG-20251203-WA0011.jpg";
import v4 from "../../assets/images/IMG-20251203-WA0012.jpg";
import v5 from "../../assets/images/IMG-20251203-WA0013.jpg";

export default function Hero() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 400,           // Faster for mobile feel
    slidesToShow: 1,      // Mobile-first default
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    arrows: false,        // Hidden by default, shown on desktop
    fade: false,          // Keep slide transition for mobile
    swipeToSlide: true,   // Partial swipes work perfectly
    touchThreshold: 10,   // Sensitive touch detection
    pauseOnHover: true,
    pauseOnDotsHover: true,
    adaptiveHeight: true, // Height adjusts to content
    responsive: [
      {
        breakpoint: 768,   // Tablet: 2 slides
        settings: {
          slidesToShow: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 1024,  // Desktop: 3 slides + arrows
        settings: {
          slidesToShow: 3,
          arrows: true,
        },
      },
    ],
  };

  const slides = [
    { id: 1, image: v1, alt: "Vraj Pan Center premium paan varieties" },
    { id: 2, image: v2, alt: "Fresh pan masala selection" },
    { id: 3, image: v3, alt: "Special mouth fresheners" },
    { id: 4, image: v4, alt: "Traditional pan center showcase" },
    { id: 5, image: v5, alt: "Vraj Pan Center best sellers" },
  ];

  return (
    <section className="hero-section" role="region" aria-label="Featured products">
      <h1 className="hero-title">Vraj Pan Center</h1>
      
      <div className="hero-slider">
        <Slider {...sliderSettings}>
          {slides.map((item) => (
            <div key={item.id} className="slide-container">
              <div className="hero-slide-card">
                <div className="hero-slide-image-wrapper">
                  <img 
                    src={item.image} 
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
