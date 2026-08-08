import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Button,
  Row,
  Col,
  ListGroup,
  Image,
  Card,
} from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';

import Message from '../components/Message';
import CheckoutSteps from '../components/CheckoutSteps';
import Loader from '../components/Loader';

import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';

const PlaceOrderScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);

  const [createOrder, { isLoading, error }] =
    useCreateOrderMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    } else if (!cart.paymentMethod) {
      navigate('/payment');
    }
  }, [
    cart.paymentMethod,
    cart.shippingAddress.address,
    navigate,
  ]);

  // Convert everything to Number
  const itemsPrice = Number(cart.itemsPrice || 0);
  const shippingPrice = Number(cart.shippingPrice || 0);
  const taxPrice = Number(cart.taxPrice || 0);
  const discount = Number(cart.discount || 0);

  // Calculate discount
  const discountAmount =
    itemsPrice * (discount / 100);

  // Calculate final total
  const discountedItemsPrice =
    itemsPrice - discountAmount;

  const finalTotalPrice =
    discountedItemsPrice +
    shippingPrice +
    taxPrice;

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,

        shippingAddress: cart.shippingAddress,

        paymentMethod: cart.paymentMethod,

        // Original items price
        itemsPrice: itemsPrice,

        shippingPrice: shippingPrice,

        taxPrice: taxPrice,

        // Final price after discount
        totalPrice: finalTotalPrice,

        // Coupon
        coupon: cart.coupon || '',
        discount: discount,
      }).unwrap();

      dispatch(clearCartItems());

      navigate(`/order/${res._id}`);
    } catch (err) {
      toast.error(
        err?.data?.message || err?.error || 'Order failed'
      );
    }
  };

  return (
    <>
      <CheckoutSteps step1 step2 step3 step4 />

      <Row>
        <Col md={8}>
          <ListGroup variant='flush'>

            {/* Shipping */}
            <ListGroup.Item>
              <h2>Shipping</h2>

              <p>
                <strong>Address: </strong>
                {cart.shippingAddress.address},{' '}
                {cart.shippingAddress.city}{' '}
                {cart.shippingAddress.postalCode},{' '}
                {cart.shippingAddress.country}
              </p>
            </ListGroup.Item>

            {/* Payment */}
            <ListGroup.Item>
              <h2>Payment Method</h2>

              <p>
                <strong>Method: </strong>
                {cart.paymentMethod}
              </p>
            </ListGroup.Item>

            {/* Order Items */}
            <ListGroup.Item>
              <h2>Order Items</h2>

              {cart.cartItems.length === 0 ? (
                <Message>Your cart is empty</Message>
              ) : (
                <ListGroup variant='flush'>
                  {cart.cartItems.map((item, index) => (
                    <ListGroup.Item key={index}>
                      <Row>
                        <Col md={1}>
                          <Image
                            src={item.image}
                            alt={item.name}
                            fluid
                            rounded
                          />
                        </Col>

                        <Col>
                          <Link
                            to={`/product/${item.product}`}
                          >
                            {item.name}
                          </Link>
                        </Col>

                        <Col md={4}>
                          {item.qty} x $
                          {Number(item.price).toFixed(2)}
                          {' = $'}
                          {(
                            Number(item.qty) *
                            Number(item.price)
                          ).toFixed(2)}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>

          </ListGroup>
        </Col>

        {/* Order Summary */}
        <Col md={4}>
          <Card>
            <ListGroup variant='flush'>

              <ListGroup.Item>
                <h2>Order Summary</h2>
              </ListGroup.Item>

              {/* Items */}
              <ListGroup.Item>
                <Row>
                  <Col>Items</Col>
                  <Col>
                    ${itemsPrice.toFixed(2)}
                  </Col>
                </Row>
              </ListGroup.Item>

              {/* Coupon */}
              {discount > 0 && (
                <>
                  <ListGroup.Item>
                    <Row>
                      <Col>
                        <strong>Coupon</strong>
                      </Col>

                      <Col>
                        {cart.coupon || 'Coupon Applied'}
                      </Col>
                    </Row>
                  </ListGroup.Item>

                  <ListGroup.Item>
                    <Row>
                      <Col>
                        Discount ({discount}%)
                      </Col>

                      <Col className='text-success'>
                        -${discountAmount.toFixed(2)}
                      </Col>
                    </Row>
                  </ListGroup.Item>
                </>
              )}

              {/* Shipping */}
              <ListGroup.Item>
                <Row>
                  <Col>Shipping</Col>
                  <Col>
                    ${shippingPrice.toFixed(2)}
                  </Col>
                </Row>
              </ListGroup.Item>

              {/* Tax */}
              <ListGroup.Item>
                <Row>
                  <Col>Tax</Col>
                  <Col>
                    ${taxPrice.toFixed(2)}
                  </Col>
                </Row>
              </ListGroup.Item>

              {/* Total */}
              <ListGroup.Item>
                <Row>
                  <Col>
                    <strong>Total</strong>
                  </Col>

                  <Col>
                    <strong>
                      ${finalTotalPrice.toFixed(2)}
                    </strong>
                  </Col>
                </Row>
              </ListGroup.Item>

              {/* Error */}
              {error && (
                <ListGroup.Item>
                  <Message variant='danger'>
                    {error?.data?.message ||
                      error?.error ||
                      'Order creation failed'}
                  </Message>
                </ListGroup.Item>
              )}

              {/* Place Order */}
              <ListGroup.Item>
                <Button
                  type='button'
                  className='btn-block w-100'
                  disabled={
                    cart.cartItems.length === 0 ||
                    isLoading
                  }
                  onClick={placeOrderHandler}
                >
                  Place Order
                </Button>

                {isLoading && <Loader />}
              </ListGroup.Item>

            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default PlaceOrderScreen;