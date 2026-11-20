import { Container, Row, Col, Card } from "react-bootstrap";

const features = [
  {
    icon: "bi-truck",
    title: "Free Shipping",
    desc: "Get 10% cash back, free shipping, free returns, and more at 1000+ top retailers!",
  },
  {
    icon: "bi-arrow-repeat",
    title: "30 Days Money Back",
    desc: "100% satisfaction guaranteed, or get your money back within 30 days!",
  },
  {
    icon: "bi-shield-lock",
    title: "Safe Payment",
    desc: "Pay with the world’s most popular and secure payment methods.",
  },
  {
    icon: "bi-credit-card",
    title: "Loyalty Customer",
    desc: "Earn 1% cash back on the other 30% of purchases with our loyalty card.",
  },
];

const StoreFeatures = () => {
  return (
    <Container className="my-5">
      <Row className="g-4">
        {features.map((item, index) => (
          <Col key={index} md={6} lg={3}>
            <Card className="h-100 text-center border-0 shadow-sm">
              <Card.Body>
                <i
                  className={`bi ${item.icon} fs-1 text-primary mb-3`}
                ></i>
                <Card.Title className="fw-bold">
                  {item.title}
                </Card.Title>
                <Card.Text className="text-muted small">
                  {item.desc}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default StoreFeatures;
