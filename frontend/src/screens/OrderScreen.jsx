import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Card, Button } from 'react-bootstrap';
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Message from '../components/Message';
import Loader from '../components/Loader';
import {
  useDeliverOrderMutation,
  useGetOrderDetailsQuery,
  useGetPaypalClientIdQuery,
  usePayOrderMutation,
  useCancelOrderMutation,
} from '../slices/ordersApiSlice';
import { Form } from 'react-bootstrap';
import { useUpdateOrderStatusMutation } from '../slices/ordersApiSlice';
const OrderScreen = () => {
  const { id: orderId } = useParams();

  const {
    data: order,
    refetch,
    isLoading,
    error,
  } = useGetOrderDetailsQuery(orderId);

  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();

  const [deliverOrder, { isLoading: loadingDeliver }] =
    useDeliverOrderMutation();
  const [cancelOrder, { isLoading: loadingCancel }] =
    useCancelOrderMutation();
  const [updateOrderStatus] = useUpdateOrderStatusMutation();
  const { userInfo } = useSelector((state) => state.auth);

  const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();

  const {
    data: paypal,
    isLoading: loadingPayPal,
    error: errorPayPal,
  } = useGetPaypalClientIdQuery();

  useEffect(() => {
    if (!errorPayPal && !loadingPayPal && paypal.clientId) {
      const loadPaypalScript = async () => {
        paypalDispatch({
          type: 'resetOptions',
          value: {
            'client-id': paypal.clientId,
            currency: 'USD',
          },
        });
        paypalDispatch({ type: 'setLoadingStatus', value: 'pending' });
      };
      if (order && !order.isPaid) {
        if (!window.paypal) {
          loadPaypalScript();
        }
      }
    }
  }, [errorPayPal, loadingPayPal, order, paypal, paypalDispatch]);

  function onApprove(data, actions) {
    return actions.order.capture().then(async function (details) {
      try {
        await payOrder({ orderId, details });
        refetch();
        toast.success('Order is paid');
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    });
  }

  async function onApproveTest() {
  try {
    await payOrder({
      orderId,
      details: {
        id: 'TEST_PAYMENT',
        status: 'COMPLETED',
        update_time: new Date().toISOString(),
        payer: {
          email_address: 'test@cartify.com',
        },
      },
    });

    refetch();
    toast.success('Order marked as Paid!');
  } catch (err) {
    toast.error(err?.data?.message || err.error);
  }
}
  function onError(err) {
    toast.error(err.message);
  }

  function createOrder(data, actions) {
    return actions.order
      .create({
        purchase_units: [
          {
            amount: { value: order.totalPrice },
          },
        ],
      })
      .then((orderID) => {
        return orderID;
      });
  }

  const deliverHandler = async () => {
    await deliverOrder(orderId);
    refetch();
  };
  const cancelOrderHandler = async () => {
  if (!window.confirm('Are you sure you want to cancel this order?')) {
    return;
  }

  try {
    await cancelOrder(orderId).unwrap();

    toast.success('Order cancelled successfully');
    refetch();
  } catch (err) {
    toast.error(err?.data?.message || err.error);
  }
};
  return isLoading ? (
    <Loader />
  ) : error ? (
    <Message variant='danger'>{error}</Message>
  ) : (
    <>
      <h1>Order {order._id}</h1>
      <Row>
        <Col md={8}>
          <ListGroup variant='flush'>
            <ListGroup.Item>
              <h2>Shipping</h2>
              <p>
                <strong>Name: </strong> {order.user.name}
              </p>
              <p>
                <strong>Email: </strong>{' '}
                <a href={`mailto:${order.user.email}`}>{order.user.email}</a>
              </p>
              <p>
                <strong>Address:</strong>
                {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                {order.shippingAddress.postalCode},{' '}
                {order.shippingAddress.country}
              </p>
              <p>
  <strong>Order Status:</strong>{' '}
  <span
    style={{
      color:
        order.status === 'Delivered'
          ? 'green'
          : order.status === 'Shipped'
          ? 'blue'
          : order.status === 'Processing'
          ? 'orange'
          : 'red',
      fontWeight: 'bold',
    }}
  >
    {order.status}
  </span>
</p>
<h5 className="mt-3">Tracking History</h5>

<ListGroup.Item>
  {order.trackingHistory &&
    order.trackingHistory.map((item, index) => (
      <div
        key={index}
        style={{
          borderLeft: '3px solid #0d6efd',
          paddingLeft: '12px',
          marginBottom: '12px',
        }}
      >
        <strong>{item.status}</strong>
        <br />
        <small>{new Date(item.date).toLocaleString()}</small>
      </div>
    ))}
</ListGroup.Item>
              {order.isDelivered ? (
                <Message variant='success'>
                  Delivered on {order.deliveredAt}
                </Message>
              ) : (
                <Message variant='danger'>Not Delivered</Message>
              )}
            </ListGroup.Item>

            <ListGroup.Item>
  <h2>Payment Method</h2>

  <p>
    <strong>Method: </strong>
    {order.paymentMethod}
  </p>

  {order.isPaid ? (
    <Message variant="success">
      Paid on {order.paidAt}
    </Message>
  ) : (
    <>
      <Message variant="danger">
        Not Paid
      </Message>

      {order.paymentMethod === "COD" && (
        <Message variant="warning">
          Cash on Delivery selected. Payment will be collected at delivery.
        </Message>
      )}
    </>
  )}
</ListGroup.Item>

            <ListGroup.Item>
              <h2>Order Items</h2>
              {order.orderItems.length === 0 ? (
                <Message>Order is empty</Message>
              ) : (
                <ListGroup variant='flush'>
                  {order.orderItems.map((item, index) => (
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
                          <Link to={`/product/${item.product}`}>
                            {item.name}
                          </Link>
                        </Col>
                        <Col md={4}>
                          {item.qty} x ${item.price} = ${item.qty * item.price}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>
          </ListGroup>
        </Col>
        <Col md={4}>
          <Card>
            <ListGroup variant='flush'>
              <ListGroup.Item>
                <h2>Order Summary</h2>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Items</Col>
                  <Col>${order.itemsPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Shipping</Col>
                  <Col>${order.shippingPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Tax</Col>
                  <Col>${order.taxPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Total</Col>
                  <Col>${order.totalPrice}</Col>
                </Row>
              </ListGroup.Item>
              {!order.isPaid && order.paymentMethod === 'PayPal' && (
                <ListGroup.Item>
                  {loadingPay && <Loader />}
                  <Button
                    variant="success"
                    className="w-100 mb-3"
                    onClick={onApproveTest}
                  >
                    Test Pay Order
                  </Button>
                  {isPending ? (
                    <Loader />
                  ) : (
                    <div>
                      {/* THIS BUTTON IS FOR TESTING! REMOVE BEFORE PRODUCTION! */}
                      {/* <Button
                        style={{ marginBottom: '10px' }}
                        onClick={onApproveTest}
                      >
                        Test Pay Order
                      </Button> */}

                      <div>
                        <PayPalButtons
                          createOrder={createOrder}
                          onApprove={onApprove}
                          onError={onError}
                        ></PayPalButtons>
                      </div>
                    </div>
                  )}
                </ListGroup.Item>
              )}

              {loadingDeliver && <Loader />}
              {loadingCancel && <Loader />}
              {userInfo &&
                userInfo.isAdmin &&
                order.isPaid &&
                !order.isDelivered && (
                  <ListGroup.Item>
                    <Button
                      type='button'
                      className='btn btn-block'
                      onClick={deliverHandler}
                    >
                      Mark As Delivered
                    </Button>
                  </ListGroup.Item>
                )}
                {userInfo &&
  !userInfo.isAdmin &&
  (order.status === 'Placed' ||
    order.status === 'Processing') && (
    <ListGroup.Item>
      <Button
        type='button'
        variant='danger'
        className='w-100'
        onClick={cancelOrderHandler}
      >
        Cancel Order
      </Button>
    </ListGroup.Item>
  )}
              {userInfo && userInfo.isAdmin && (
  <ListGroup.Item>
    <h5>Update Order Status</h5>

    <Form.Select
      value={order.status}
      onChange={async (e) => {
        try {
          await updateOrderStatus({
            orderId: order._id,
            status: e.target.value,
          }).unwrap();

          toast.success('Status Updated');
          refetch();
        } catch (err) {
          toast.error('Failed to update status');
        }
      }}
    >
      <option value="Placed">Placed</option>
      <option value="Processing">Processing</option>
      <option value="Shipped">Shipped</option>
      <option value="Delivered">Delivered</option>
    </Form.Select>
  </ListGroup.Item>
)}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default OrderScreen;
