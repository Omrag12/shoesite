import "./PromoSection.css";
import { useNavigate } from "react-router-dom";

const PromoSection = () => {
  const navigate = useNavigate();

  const promoItems = [
    {
      title: "Nike 2026",
      brand: "Nike",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      large: true,
    },
    {
      title: "ADIDAS",
      brand: "Adidas",
      image: "https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg",
    },
    {
      title: "AIR JORDAN",
      brand: "Air Jordan",
      image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
    },
    {
      title: "CAMPUS",
      brand: "Campus",
      image:
        "https://www.campusshoes.com/cdn/shop/files/OG-30_22G-1249_L.GRY_L.MAUVE_7_900x_b0c3923e-2e74-4a3b-a271-32951aa0234a.webp?v=1755935381",
    },
    {
      title: "PUMA",
      brand: "Puma",
      image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb",
    },
  ];

  const handleClick = (brand) => {
    navigate(`/products/men?brand=${brand}`);
  };

  return (
    <div className="promo-container">
      {promoItems.map((item, idx) => (
        <div
          key={idx}
          className={`promo ${item.large ? "large" : ""}`}
          onClick={() => handleClick(item.brand)}
          style={{ cursor: "pointer" }}
        >
          <img src={item.image} alt={item.title} />
          <div className="promo-text">
            <h3>{item.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PromoSection;
