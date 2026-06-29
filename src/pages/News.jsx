import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, InputGroup } from 'react-bootstrap';
import { FaSearch, FaRegCalendarAlt } from 'react-icons/fa';

const newLists = [
  { id: 1, title: 'Woman bakes expletive-laden pies to ‘get a rise’ out of her grandmother in annual tradition', description: '“What started as a means to get a rise out of my Grammy has snowballed into a weird family tradition,” wrote Jess Lydon.', images: 'images/event-1.jpg' },
  { id: 2, title: 'Martha Stewart shows off her 30 pies after canceled Thanksgiving dinner plans', description: 'Queen of Thanksgiving Martha Stewart may not be hosting a turkey dinner this year but fret not, she will still be celebrating with literally 30 pies.', images: 'images/event-2.jpg' },
  { id: 3, title: 'Burger King is testing a new breakfast sandwich', description: 'This is a win for the flatbread fans.', images: 'images/event-3.jpg' },
  { id: 4, title: 'Popeyes permanently adds chicken wings to its menu', description: 'And you can get ’em in five different flavors.', images: 'images/event-4.jpg' },
  { id: 5, title: 'Top salmon with a sizzling mix of aromatics and spices', description: 'Tadka is a ubiquitous South Asian technique that adds a dramatic last-minute coat of flavor.', images: 'images/event-5.jpg' },
  { id: 6, title: '80 Christmas dinner ideas for the ultimate holiday feast', description: 'Build the perfect Christmas menu with these delicious recipes.', images: 'images/event-6.jpg' },
  { id: 7, title: 'How to make the easiest prime rib roast for the holidays', description: 'Use these tips and tricks to make a juicy and amazingly delicious prime rib roast.', images: 'images/event-7.jpg' },
  { id: 8, title: 'Turn leftover turkey into a flavorful Waldorf salad', description: 'This light, bright turkey salad is the best post-Thanksgiving lunch.', images: 'images/event-8.jpg' },
];

const News = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNews = newLists.filter(
    (news) =>
      news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      news.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container className="my-5 fade-in-up">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
        <div>
          <h1 className="fw-bold m-0">Latest Culinary News</h1>
          <p className="text-secondary mt-1">Stay up to date with events, recipes, and dining trends</p>
        </div>
        
        <div style={{ maxWidth: '350px', width: '100%' }}>
          <InputGroup className="shadow-sm rounded-3 overflow-hidden">
            <InputGroup.Text className="bg-white border-end-0 border-secondary-subtle">
              <FaSearch className="text-secondary" />
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-start-0 border-secondary-subtle py-2 shadow-none"
              style={{ fontSize: '1rem' }}
            />
          </InputGroup>
        </div>
      </div>

      {filteredNews.length > 0 ? (
        <Row className="g-4">
          {filteredNews.map((news) => (
            <Col key={news.id} xs={12} sm={6} lg={4} xl={3}>
              <Card className="card-custom">
                <div className="overflow-hidden position-relative">
                  <Card.Img
                    variant="top"
                    src={`/${news.images}`}
                    className="card-img-custom"
                    alt={news.title}
                  />
                  <span 
                    className="position-absolute top-0 end-0 m-3 badge px-3 py-2 bg-dark bg-opacity-75 text-white"
                    style={{ fontSize: '0.8rem', borderRadius: '50px', backdropFilter: 'blur(4px)' }}
                  >
                    Food News
                  </span>
                </div>
                <Card.Body className="d-flex flex-column p-4">
                  <div className="d-flex align-items-center gap-2 mb-3 text-secondary" style={{ fontSize: '0.85rem' }}>
                    <FaRegCalendarAlt />
                    <span>June 24, 2026</span>
                  </div>
                  <Card.Title className="card-title-custom line-clamp-2" title={news.title}>
                    {news.title}
                  </Card.Title>
                  <Card.Text className="card-text-custom line-clamp-3 mb-4">
                    {news.description}
                  </Card.Text>
                  <a 
                    href="#read-more" 
                    className="mt-auto fw-semibold text-decoration-none" 
                    style={{ color: 'var(--primary-color)', fontSize: '0.95rem' }}
                    onClick={(e) => e.preventDefault()}
                  >
                    Read Full Article →
                  </a>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div className="text-center py-5">
          <h3 className="text-muted">No news articles match your search.</h3>
          <p className="text-secondary">Try searching for other words like "pie", "turkey", "wings" or "dinner".</p>
        </div>
      )}
    </Container>
  );
};

export default News;
