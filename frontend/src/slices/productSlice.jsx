/* eslint-disable no-unused-vars */
import { createSlice } from "@reduxjs/toolkit";
const productSlice = createSlice({
  name: "product",
  initialState: {
    loading: false,
    product: {}, //sothanai daa dei
    isReviewSubmitted: false,
    isProductCreated: false,
  },
  reducers: {
    productRequest: (state, action) => {
      //2nd step 1st
      return {
        ...state,
        loading: true,
      };
    },
    productSuccess: (state, action) => {
      //2nd step 2nd success
      //console.log(action.payload);
      return {
        ...state,
        loading: false,
        product: action.payload.product, //i made a mistake here that we should not place this in another fragment or we will get an error
      };
    },
    productFail: (state, action) => {
      //2nd step 2nd failed
      //console.log(action.payload);
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    },
    createReviewRequest: (state, action) => {
      return {
        ...state,
        loading: true,
      };
    },
    createReviewSuccess: (state, action) => {
      return {
        ...state,
        loading: false,
        isReviewSubmitted: true,
      };
    },
    createReviewFail: (state, action) => {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    },
    clearReviewSubmitted: (state, action) => {
      return {
        ...state,
        isReviewSubmitted: false,
      };
    },
    clearErrors: (state, action) => {
      return {
        ...state,
        error: null,
      };
    },
    clearProduct: (state, action) => {
      return {
        ...state,
        product: {},
      };
    },
    newProductRequest: (state, action) => {
      return {
        ...state,
        loading: true,
      };
    },
    newProductSuccess: (state, action) => {
      return {
        ...state,
        loading: false,
        product: action.payload.product,
        isProductCreated: true,
      };
    },
    newProductFail: (state, action) => {
      return {
        ...state,
        loading: false,
        error: action.payload,
        isProductCreated: false,
      };
    },
    clearProductCreated: (state, action) => {
      return {
        ...state,
        isProductCreated: false,
      };
    },
  },
});

const { actions, reducer } = productSlice;
export const {
  productRequest,
  productSuccess,
  productFail,
  createReviewRequest,
  createReviewSuccess,
  createReviewFail,
  clearErrors,
  clearReviewSubmitted,
  clearProduct,
  newProductRequest,
  newProductSuccess,
  newProductFail,
  clearProductCreated,
} = actions;
export default reducer;
