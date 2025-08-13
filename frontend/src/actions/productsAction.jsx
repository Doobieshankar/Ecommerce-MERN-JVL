/* import axios from 'axios';
import { productsFail, productsSuccess, productsRequest } from '../slices/productsSlices';
import { createAsyncThunk } from '@reduxjs/toolkit';


export const getProducts = createAsyncThunk(

    "/api/v1/products", async (dispatch) => {
    try {  
        dispatch(productsRequest()) 
        let link = `/api/v1/products`;
        const { data }  =  await axios.get(link);
        dispatch(productsSuccess(data))
    } catch (error) {
        //handle error
        dispatch(productsFail(error.response.data.message))
    }
    
});
 */
/*
export const fetchAllProducts = createAsyncThunk(
  "/products/fetchAllProducts",
  async () => {
    const result = await axios.get(
      "http://localhost:5000/api/admin/products/get"
    );

    return result?.data;
  }
);
*/

import axios from "axios";
import {
  productsFail,
  productsSuccess,
  productsRequest,
  adminProductRequest,
  adminProductSuccess,
  adminProductFail,
} from "../slices/productsSlices";
//import { createAsyncThunk } from '@reduxjs/toolkit';

export const getProducts =
  (keyword, price, category, rating, currentPage) => async (dispatch) => {
    try {
      dispatch(productsRequest());
      let link = `/api/v1/products?page=${currentPage}`;

      if (keyword) {
        link += `&keyword=${keyword}`;
        //console.log(`link is ${link}`); // here our link is /api/v1/products?page=1&keyword=oppo is working correctly
      }
      if (price) {
        link += `&price[gte]=${price[0]} &price[lte]=${price[1]}`;
        //console.log(`link is ${link}`);
      }

      if (category) {
        link += `&category=${category}`;
        //console.log(`category link is ${link}`);
      }

      if (rating) {
        link += `&ratings=${rating}`;
        //console.log(`rating link is ${link}`);
      }

      const { data } = await axios.get(link);
      dispatch(productsSuccess(data));
    } catch (error) {
      //handle error
      //dispatch("Its Error" + productsFail(error.response.data.message));
      dispatch(productsFail(error.response.data.message));
    }
  };

export const getAdminProducts = () => async (dispatch) => {
  try {
    dispatch(adminProductRequest());
    //console.log("called");
    const { data } = await axios.get("/api/v1/admin/products");
    dispatch(adminProductSuccess(data));
    //console.log("dispatched data ", data);
  } catch (error) {
    //console.log(error);
    dispatch(adminProductFail(error.response.data.message));
  }
};
