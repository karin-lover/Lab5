import { Badge, Card, Col, Container, Row } from "react-bootstrap";
import { newsLists } from "../data/news.js";

function News() {
  return (
    <Container className="page-section">
      <div className="section-heading">
        <Badge bg="warning" text="dark">
          News
        </Badge>
        <h1>Food News</h1>
        <p>Updates and ideas from the assignment news array.</p>
      </div>

      <Row className="g-4">
        {newsLists.map((item) => (
          <Col key={item.id} md={6} lg={4}>
            <Card className="news-card h-100">
              <Card.Img variant="top" src={item.images} alt={item.title} />
              <Card.Body>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text>{item.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default News;
