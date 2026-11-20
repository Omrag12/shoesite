import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import ProductCard from "../components/ProductCard";
import HeroCarousel from "../components/HeroCarousel";
import StoreFeatures from "../components/StoreFeatures";
import PromoSection from "../components/PromoSection";

//import "./Home.css";

const Home = ({ addToCart, wishlist = [], toggleWishlist }) => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";

    axios
      .get(`${apiUrl}/product`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ FIXED FILTERING
  const menProducts = products
    .filter((p) => p.category?.toLowerCase() === "men")
    .slice(0, 4);

  const womenProducts = products
    .filter((p) => p.category?.toLowerCase() === "women")
    .slice(0, 4);

  const kidsProudcts = products
    .filter((p) => p.category?.toLowerCase() === "kids")
    .slice(0, 4);

  const CollectionSection = ({
    title,
    subtitle,
    items,
    route,
    buttonText,
    buttonVariant,
  }) => {
    if (items.length === 0) return null;

    return (
      <Container className="my-5">
        {/* Header Row */}
        <Row className="align-items-center mb-4">
          <Col md={10} className="text-center text-md-center">
            <h2 className="fw-bold text-uppercase mb-1">{title}</h2>
            <p className="text-muted mb-0">{subtitle}</p>
          </Col>

          {/* Button on Right */}
          <Col md={2} className="text-md-end text-center mt-3 mt-md-0">
            <Button
              variant={buttonVariant}
              size="sm"
              className="px-4 rounded-pill"
              onClick={() => navigate(route)}
            >
              {buttonText} →
            </Button>
          </Col>
        </Row>

        {/* Products */}
        <Row>
          {items.map((product) => (
            <Col
              lg={3}
              md={4}
              sm={6}
              xs={12}
              key={product._id}
              className="mb-4"
            >
              <ProductCard
                product={product}
                onAddToCart={addToCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
            </Col>
          ))}
        </Row>
      </Container>
    );
  };

  return (
    <>
      <HeroCarousel />
      <StoreFeatures />
      <PromoSection />

      {/* MEN */}
      <CollectionSection
        title="Men’s Collection"
        subtitle="The most prominent product in the store, which was bought with the highest number"
        items={menProducts}
        route="products/men"
        buttonText="Shop Men"
        buttonVariant="dark"
      />

      <CollectionSection
        title="Women’s Collection"
        subtitle="The most prominent product in the store, which was bought with the highest number"
        items={womenProducts}
        route="products/women"
        buttonText="Shop Women"
        buttonVariant="dark"
      />

      <CollectionSection
        title="Kid’s Collection"
        subtitle="The most prominent product in the store, which was bought with the highest number"
        items={kidsProudcts}
        route="products/kids"
        buttonText="Shop kids"
        buttonVariant="dark"
      />
    </>
  );
};

export default Home;
