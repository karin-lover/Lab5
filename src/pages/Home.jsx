import { Link } from "react-router-dom";
import { Button, Carousel, Container } from "react-bootstrap";

const slides = [
  {
    image: "/images/slide1.jpg",
    title: "Fresh food stories",
    description: "Follow seasonal recipes, kitchen updates, and event highlights."
  },
  {
    image: "/images/slide2.jpg",
    title: "Ideas for every table",
    description: "Browse practical inspiration for breakfast, dinner, and celebrations."
  },
  {
    image: "/images/slide3.jpg",
    title: "Test your React Router knowledge",
    description: "Try the quiz after exploring the routed pages."
  }
];

function Home() {
  return (
    <>
      <Carousel className="home-carousel" fade>
        {slides.map((slide) => (
          <Carousel.Item key={slide.image}>
            <img src={slide.image} alt={slide.title} />
            <Carousel.Caption>
              <h1>{slide.title}</h1>
              <p>{slide.description}</p>
              <Button as={Link} to="/quiz" variant="light">
                Start Quiz
              </Button>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>

      <Container className="home-actions">
        <Link to="/news" className="action-link">
          Read latest food news
        </Link>
        <Link to="/contact" className="action-link">
          Contact us
        </Link>
      </Container>
    </>
  );
}

export default Home;
