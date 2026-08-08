import { useEffect, useState } from 'react';
import axios from 'axios';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

import { setWishlist } from '../slices/wishlistSlice';
import { addToCart } from '../slices/cartSlice';

const WishlistScreen = () => {
  const [wishlist, setWishlistState] = useState([]);

  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const { data } = await axios.get('/api/wishlist', {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        });

        setWishlistState(data);
        dispatch(setWishlist(data));
      } catch (error) {
        toast.error('Failed to load wishlist');
      }
    };

    if (userInfo) {
      fetchWishlist();
    }
  }, [userInfo, dispatch]);

  const removeWishlist = async (id) => {
    try {
      await axios.delete(`/api/wishlist/${id}`, {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      });

      const updatedWishlist = wishlist.filter(
        (item) => item._id !== id
      );

      setWishlistState(updatedWishlist);
      dispatch(setWishlist(updatedWishlist));

      toast.success('Removed from Wishlist');
    } catch (error) {
      toast.error('Failed to remove');
    }
  };

  const moveToCartHandler = async (product) => {
    try {
      // Add product to cart
      dispatch(addToCart({ ...product, qty: 1 }));

      // Remove product from wishlist (database)
      await axios.delete(`/api/wishlist/${product._id}`, {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      });

      // Update UI
      const updatedWishlist = wishlist.filter(
        (item) => item._id !== product._id
      );

      setWishlistState(updatedWishlist);
      dispatch(setWishlist(updatedWishlist));

      toast.success('Added to Cart');
    } catch (error) {
      toast.error('Something went wrong');
    }
  };

  return (
    <>
      <h1 className="mb-4">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <h4>Your wishlist is empty.</h4>
      ) : (
        <Row>
          {wishlist.map((product) => (
            <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
              <Card className="my-3 p-3 rounded shadow-sm">
                <Link to={`/product/${product._id}`}>
                  <Card.Img
                    variant="top"
                    src={product.image}
                    style={{
                      height: '220px',
                      objectFit: 'contain',
                    }}
                  />
                </Link>

                <Card.Body>
                  <Card.Title
                    style={{
                      minHeight: '60px',
                    }}
                  >
                    {product.name}
                  </Card.Title>

                  <Card.Text>
                    <strong>${product.price}</strong>
                  </Card.Text>

                  <div className="d-grid gap-2">
                    <Button
                      variant="primary"
                      onClick={() => moveToCartHandler(product)}
                    >
                      Add To Cart
                    </Button>

                    <Button
                      variant="outline-danger"
                      onClick={() => removeWishlist(product._id)}
                    >
                      Remove
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </>
  );
};

export default WishlistScreen;