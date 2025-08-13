/* eslint-disable no-unused-vars */
/*
import { createSlice } from "@reduxjs/toolkit";
const productsSlice = createSlice({
  name: "products",
  initialState: {
    loading: false,
  },
  reducers: {
    productsRequest(_state, _action) {
      return {
        loading: true,
      };
    },
    productsSuccess(_state, action) {
      return {
        loading: false,
        products: action.payload.products,
        productsCount: action.payload.count,
        resPerPage: action.payload.resPerPage,
      };
    },
    productsFail(_state, action) {
      return {
        loading: false,
        error: action.payload,
      };
    },
    adminProductRequest(state, action) {
      return {
        loading: true,
      };
    },
    adminProductSuccess(state, action) {
      return {
        loading: false,
        products: action.payload.products,
      };
    },
    adminProductFail(state, action) {
      return {
        loading: false,
        error: action.payload,
      };
    },
    clearError(state, action) {
      return {
        ...state,
        error: null,
      };
    },
  },
});
const { actions, reducer } = productsSlice;
export const {
  productsRequest,
  productsSuccess,
  productsFail,
  adminProductRequest,
  adminProductSuccess,
  adminProductFail,
  clearError,
} = actions;
export default reducer;
 */
import { createSlice } from "@reduxjs/toolkit";
const productsSlice = createSlice({
  name: "products",
  initialState: {
    loading: false,
    products: [],
    error: null,
    productsCount: 0,
    resPerPage: 0,
  },
  reducers: {
    productsRequest(state) {
      console.log("productsRequest action triggered");
      return {
        loading: true,
      };
    },
    productsSuccess(state, action) {
      console.log("productsSuccess action triggered", action.payload);
      return {
        loading: false,
        products: action.payload.products,
        productsCount: action.payload.count,
        resPerPage: action.payload.resPerPage,
      };
    },
    adminProductRequest(state) {
      console.log("adminProductRequest action triggered");
      return {
        loading: true,
      };
    },
    adminProductSuccess(state, action) {
      console.log("adminProductSuccess action triggered", action.payload);
      return {
        loading: false,
        products: action.payload.products,
      };
    },
    clearError(state, action) {
      return {
        ...state,
        error: null,
      };
    },
  },
});
const { actions, reducer } = productsSlice;
export const {
  productsRequest,
  productsSuccess,
  productsFail,
  adminProductRequest,
  adminProductSuccess,
  adminProductFail,
  clearError,
} = actions;
export default reducer;
