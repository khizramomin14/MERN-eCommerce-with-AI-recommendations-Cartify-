import { Card, Row, Col } from 'react-bootstrap';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import { useGetDashboardStatsQuery } from '../../slices/ordersApiSlice';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const AdminDashboardScreen = () => {
  const { data, isLoading, error } = useGetDashboardStatsQuery();

  const allMonths = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const revenueData = allMonths.map((month, index) => {
  const monthNumber = index + 1;

  const found = data?.monthlyRevenue?.find(
    (item) => item._id.month === monthNumber
  );

  return {
    month,
    revenue: found ? found.revenue : 0,
  };
});

  return (
    <>
      <h1>Admin Dashboard</h1>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <>
          {/* Dashboard Cards */}
          <Row>
            <Col md={3}>
              <Card className='text-center p-3'>
                <h5>Total Users</h5>
                <h2>{data.totalUsers}</h2>
              </Card>
            </Col>

            <Col md={3}>
              <Card className='text-center p-3'>
                <h5>Total Products</h5>
                <h2>{data.totalProducts}</h2>
              </Card>
            </Col>

            <Col md={3}>
              <Card className='text-center p-3'>
                <h5>Total Orders</h5>
                <h2>{data.totalOrders}</h2>
              </Card>
            </Col>

            <Col md={3}>
              <Card className='text-center p-3'>
                <h5>Total Revenue</h5>
                <h2>${Number(data.totalRevenue).toFixed(2)}</h2>
              </Card>
            </Col>
          </Row>

          {/* Revenue Graph */}
          <Row className='mt-4'>
            <Col md={12}>
              <Card>
                <Card.Body>
                  <h2>Revenue Overview</h2>

                  {revenueData.length === 0 ? (
                    <Message>No revenue data available.</Message>
                  ) : (
                    <ResponsiveContainer width='100%' height={350}>
  <LineChart data={revenueData}>
    <CartesianGrid strokeDasharray='3 3' />

    <XAxis dataKey='month' />

    <YAxis />

    <Tooltip
      formatter={(value) => `$${Number(value).toFixed(2)}`}
    />

    <Line
      type='monotone'
      dataKey='revenue'
      stroke='#4ea8ff'
      strokeWidth={3}
    />
  </LineChart>
</ResponsiveContainer>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
      )}
    </>
  );
};

export default AdminDashboardScreen;