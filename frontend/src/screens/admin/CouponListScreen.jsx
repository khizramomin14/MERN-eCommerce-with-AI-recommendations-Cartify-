import { Table, Button } from 'react-bootstrap';
import {
  useGetCouponsQuery,
  useCreateCouponMutation,
  useDeleteCouponMutation,
} from '../../slices/couponApiSlice';

const CouponListScreen = () => {
  const { data: coupons = [], refetch } = useGetCouponsQuery();

  const [createCoupon] = useCreateCouponMutation();
  const [deleteCoupon] = useDeleteCouponMutation();

  const createHandler = async () => {
    const code = prompt('Coupon Code');

    const discount = prompt('Discount %');

    const expiryDate = prompt('Expiry Date (YYYY-MM-DD)');

    await createCoupon({
      code,
      discount,
      expiryDate,
    });

    refetch();
  };

  const deleteHandler = async (id) => {
    if (window.confirm('Delete Coupon?')) {
      await deleteCoupon(id);
      refetch();
    }
  };

  return (
    <>
      <h1>Coupons</h1>

      <Button onClick={createHandler}>
        Add Coupon
      </Button>

      <Table striped bordered hover responsive className='mt-3'>
        <thead>
          <tr>
            <th>Code</th>
            <th>Discount</th>
            <th>Expiry</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {coupons.map((coupon) => (
            <tr key={coupon._id}>
              <td>{coupon.code}</td>
              <td>{coupon.discount}%</td>
              <td>
                {new Date(coupon.expiryDate).toLocaleDateString()}
              </td>

              <td>
                <Button
                  variant="danger"
                  onClick={() =>
                    deleteHandler(coupon._id)
                  }
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default CouponListScreen;