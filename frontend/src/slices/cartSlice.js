import { createSlice } from '@reduxjs/toolkit';
import { updateCart } from '../utils/cartUtils';

const savedCart = localStorage.getItem('cart');

const initialState = savedCart
  ? {
      ...JSON.parse(savedCart),
      coupon: JSON.parse(savedCart).coupon || '',
      discount: JSON.parse(savedCart).discount || 0,
    }
  : {
      cartItems: [],
      shippingAddress: {},
      paymentMethod: 'PayPal',
      coupon: '',
      discount: 0,
    };

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      const existItem = state.cartItems.find(
        (x) => x._id === item._id
      );

      if (existItem) {
        state.cartItems = state.cartItems.map((x) =>
          x._id === existItem._id ? item : x
        );
      } else {
        state.cartItems = [...state.cartItems, item];
      }

      return updateCart(state, item);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (x) => x._id !== action.payload
      );

      return updateCart(state);
    },

    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;

      localStorage.setItem('cart', JSON.stringify(state));
    },

    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;

      localStorage.setItem('cart', JSON.stringify(state));
    },

    // APPLY COUPON
    setCoupon: (state, action) => {
      state.coupon = action.payload.coupon;
      state.discount = action.payload.discount;

      localStorage.setItem('cart', JSON.stringify(state));
    },

    // CLEAR CART AFTER ORDER
    clearCartItems: (state) => {
      state.cartItems = [];
      state.coupon = '';
      state.discount = 0;

      localStorage.setItem('cart', JSON.stringify(state));
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  saveShippingAddress,
  savePaymentMethod,
  setCoupon,
  clearCartItems,
} = cartSlice.actions;

export default cartSlice.reducer;