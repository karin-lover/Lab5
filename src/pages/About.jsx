import { Col, Container, Row } from "react-bootstrap";

function About() {
  return (
    <Container className="page-section">
      <Row className="align-items-center g-5">
        <Col lg={6}>
          <img className="about-image" src="/images/menu-01.jpg" alt="Prepared dish" />
        </Col>
        <Col lg={6}>
          <div className="section-heading text-start">
            <h1>About Food House</h1>
            <p>
              Food House is a React Router lab project that demonstrates page routing,
              Bootstrap layout, reusable components, and data-driven rendering.
            </p>
          </div>
          <p>
            The site includes a routed home page, news page, about page, contact page,
            and quiz page. News items and quiz questions are stored in arrays and rendered
            through React components.
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default About;
