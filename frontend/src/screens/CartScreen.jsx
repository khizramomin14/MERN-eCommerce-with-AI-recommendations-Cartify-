import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Row,
  Col,
  ListGroup,
  Image,
  Form,
  Button,
  Card,
} from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import { useState } from 'react';
import axios from 'axios';
import Message from '../components/Message';

import {
  addToCart,
  removeFromCart,
  setCoupon,
} from '../slices/cartSlice';
import { useGetCouponsQuery } from '../slices/couponApiSlice';
const CartScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;
  const [coupon, setCouponCode] = useState('');
  const { data: coupons = [] } = useGetCouponsQuery();
  const addToCartHandler = async (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };
  const [selectedCoupon, setSelectedCoupon] = useState('');
  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };
  const applyCoupon = async () => {
  try {
    const { data } = await axios.post('/api/coupons/validate', {
      code: coupon,
    });

    dispatch(
      setCoupon({
        coupon: coupon,
        discount: data.discount,
      })
    );

    alert(`Coupon Applied! ${data.discount}% OFF`);
  } catch (error) {
    alert('Invalid Coupon');
  }
};
  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping');
  };

  return (
    <Row>
      <Col md={8}>
        <h1 style={{ marginBottom: '20px' }}>Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <Message>
            Your cart is empty <Link to='/'>Go Back</Link>
          </Message>
        ) : (
          <ListGroup variant='flush'>
            {cartItems.map((item) => (
              <ListGroup.Item key={item._id}>
                <Row>
                  <Col md={2}>
                    <Image src={item.image} alt={item.name} fluid rounded />
                  </Col>
                  <Col md={3}>
                    <Link to={`/product/${item._id}`}>{item.name}</Link>
                  </Col>
                  <Col md={2}>${item.price}</Col>
                  <Col md={2}>
                    <Form.Control
                      as='select'
                      value={item.qty}
                      onChange={(e) =>
                        addToCartHandler(item, Number(e.target.value))
                      }
                    >
                      {[...Array(item.countInStock).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </Form.Control>
                  </Col>
                  <Col md={2}>
                    <Button
                      type='button'
                      variant='light'
                      onClick={() => removeFromCartHandler(item._id)}
                    >
                      <FaTrash />
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Col>
      <Col md={4}>
        <Card>
          <ListGroup variant='flush'>
            <ListGroup.Item>
              <h2>
                Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items
                items
              </h2>
              <p>
  <strong>
    $
    {cartItems
      .reduce((acc, item) => acc + item.qty * item.price, 0)
      .toFixed(2)}
  </strong>
</p>

{cart.discount > 0 && (
  <>
    <h4>
      Discount: {cart.discount}%
    </h4>

    <h4>
      Total: $
      {(
        cartItems.reduce(
          (acc, item) => acc + item.qty * item.price,
          0
        ) *
        (1 - cart.discount / 100)
      ).toFixed(2)}
    </h4>
  </>
)}
              $
              {cartItems
                .reduce((acc, item) => acc + item.qty * item.price, 0)
                .toFixed(2)}
            </ListGroup.Item>
            <ListGroup.Item>
  <Form.Group>
    <Form.Label>Coupon Code</Form.Label>

    <Form.Select
      value={selectedCoupon}
      onChange={(e) => {
        setSelectedCoupon(e.target.value);
        setCouponCode(e.target.value);
      }}
    >
      <option value="">Select Coupon</option>

      {coupons
        .filter(
          (coupon) =>
            coupon.active &&
            new Date(coupon.expiryDate) > new Date()
        )
        .map((coupon) => (
          <option key={coupon._id} value={coupon.code}>
            {coupon.code} - {coupon.discount}% OFF
          </option>
        ))}
    </Form.Select>

    <Button
      className="mt-2 w-100"
      variant="success"
      onClick={applyCoupon}
    >
      Apply Coupon
    </Button>
  </Form.Group>
</ListGroup.Item>
            <ListGroup.Item>
              <Button
                type='button'
                className='btn-block'
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
              >
                Proceed To Checkout
              </Button>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
    </Row>
  );
};

export default CartScreen;
