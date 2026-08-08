import { Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Loader from './Loader';
import { useGetRecommendationsQuery } from '../slices/productsApiSlice';

const RecommendedProducts = ({ productId }) => {
  const {
    data: products,
    isLoading,
    error,
  } = useGetRecommendationsQuery(productId);

  if (isLoading) {
    return <Loader />;
  }

  if (error || !products || products.length === 0) {
    return null;
  }

  return (
    <section className='mt-5 mb-5'>
      <h2>Recommended For You</h2>

      <Row>
        {products.map((product) => (
          <Col
            key={product._id}
            sm={12}
            md={6}
            lg={3}
            className='mb-4'
          >
            <Card className='h-100 shadow-sm'>
              <Link to={`/product/${product._id}`}>
                <Card.Img
                  variant='top'
                  src={product.image}
                  alt={product.name}
                  style={{
                    height: '200px',
                    objectFit: 'contain',
                    padding: '10px',
                  }}
                />
              </Link>

              <Card.Body>
                <Link
                  to={`/product/${product._id}`}
                  style={{
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <Card.Title>{product.name}</Card.Title>
                </Link>

                <Card.Text>
                  <strong>${product.price}</strong>
                </Card.Text>

                <Card.Text>
                  ⭐ {product.rating || 0}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default RecommendedProducts;