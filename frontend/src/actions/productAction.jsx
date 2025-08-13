import axios from "axios";
import {
  productRequest,
  productSuccess,
  productFail,
  createReviewRequest,
  createReviewSuccess,
  createReviewFail,
  newProductFail,
  newProductRequest,
  newProductSuccess,
} from "../slices/productSlice";

export const getProduct = (id) => async (dispatch) => {
  // here id is a parameter that is passed from products page when we click on a product in products page
  try {
    console.log("its ID 2" + id);
    dispatch(productRequest()); //// 2 nd step
    let link = `/api/v1/product/${id}`; // 1 st step
    const { data } = await axios.get(link); // 3 rd step
    //console.log("its DATA" + data);
    dispatch(productSuccess(data)); // 4 th step success
  } catch (error) {
    //handle error
    dispatch(productFail(error.response.data.message)); // 4 th step error
  }
};

export const createReview = (reviewData) => async (dispatch) => {
  try {
    dispatch(createReviewRequest());
    const config = {
      headers: {
        "Content-type": "application/json",
      },
    };
    const { data } = await axios.put(`/api/v1/review`, reviewData, config);
    dispatch(createReviewSuccess(data));
  } catch (error) {
    dispatch(createReviewFail(error.response.data.message));
  }
};

export const createNewProduct = (productData) => async (dispatch) => {
  try {
    //console.log("product data is", productData);
    dispatch(newProductRequest());
    const { data } = await axios.post("/api/v1/admin/product/new", productData);
    dispatch(newProductSuccess(data));
  } catch (error) {
    dispatch(newProductFail(error.response.data.message));
  }
};
