import { apiSlice } from './apiSlice';

const COUPON_URL = '/api/coupons';

export const couponApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCoupons: builder.query({
      query: () => COUPON_URL,
    }),

    createCoupon: builder.mutation({
      query: (data) => ({
        url: COUPON_URL,
        method: 'POST',
        body: data,
      }),
    }),

    deleteCoupon: builder.mutation({
      query: (id) => ({
        url: `${COUPON_URL}/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const {
  useGetCouponsQuery,
  useCreateCouponMutation,
  useDeleteCouponMutation,
} = couponApiSlice;