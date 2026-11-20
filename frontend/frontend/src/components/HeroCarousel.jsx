import Carousel from "react-bootstrap/Carousel";
import "./HeroCarousel.css";
import pic1 from "../assets/shoes/pic1.png";
import pic2 from "../assets/shoes/pic2.png";
import pic3 from "../assets/shoes/pic3.png";
import { useNavigate } from "react-router-dom";


const slides = [
  
  {
    tag: "TRENDING PRODUCTS 2026",
    title: "Adidas Superstar",
    brand:"Adidas",
    desc: "Iconic street-style sneakers",
    image: pic1,
    bg: "yellow",
  },
  {
    tag: "TOP SELLING",
    title: "Nike",
     brand: "Nike",
    desc: "Premium winter collection",
    image: pic3,
    bg: "dark",
  },
  {
    tag: "NEW ARRIVALS",
    title: "Air Jordan",
    brand: "Air Jordan",
    desc: "Limited edition sneakers",
    image: pic2,
    bg: "yellow",
  },
];



const HeroCarousel = () => {
  const handleClick = (brand) => {
    navigate(`/products/men?brand=${brand}`);
  };
  const navigate = useNavigate();
  
  return (
    <div id="hero-carousel">
      <Carousel fade interval={4000} controls={false} indicators>
        {slides.map((slide, i) => (
          <Carousel.Item key={i}>
            <div className={`hero-banner ${slide.bg}`}>
              <div className="hero-content">
                <span className="tag animated-tag">{slide.tag}</span>
                <h1 className="animated-title">{slide.title}</h1>
                <p className="animated-desc">{slide.desc}</p>
                <button  onClick={() => handleClick(slide.brand)} className="hero-btn animated-btn">
                  View Collection
                </button>
              </div>

              <img
                src={slide.image}
                alt={slide.title}
                className="hero-product"
              />
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default HeroCarousel;
