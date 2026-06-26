import { Button, Col, Container, Form, Row } from "react-bootstrap";

function Contact() {
  return (
    <Container className="page-section">
      <Row className="justify-content-center">
        <Col lg={8} xl={7}>
          <div className="section-heading">
            <h1>Contact Us</h1>
            <p>Send a message using React Bootstrap form controls.</p>
          </div>

          <Form className="contact-form">
            <Row className="g-3">
              <Col md={6}>
                <Form.Group controlId="contactName">
                  <Form.Label>Full name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="contactEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="name@example.com" />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="contactSubject">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control type="text" placeholder="Message subject" />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="contactMessage">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={5} placeholder="Write your message" />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Button type="submit" className="submit-button">
                  Send Message
                </Button>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;
