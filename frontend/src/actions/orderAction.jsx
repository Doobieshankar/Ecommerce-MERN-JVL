import {
  createOrderFail,
  createOrderRequest,
  createOrderSuccess,
  orderDetailFail,
  orderDetailRequest,
  orderDetailSuccess,
  userOrdersFail,
  userOrdersRequest,
  userOrdersSuccess,
} from "../slices/orderSlice";
import axios from "axios";

export const createOrder = (order) => async (dispatch) => {
  try {
    dispatch(createOrderRequest());
    //console.log("order is ", order);
    const { data } = await axios.post("/api/v1/order/new", order);
    dispatch(createOrderSuccess(data));
  } catch (error) {
    dispatch(createOrderFail(error.response.data.message));
    //console.log("your order is ", order, "so you got error");
  }
};

export const userOrders = async (dispatch) => {
  try {
    dispatch(userOrdersRequest());
    const { data } = await axios.get("/api/v1/myorders");
    //console.log("data is ", data);
    dispatch(userOrdersSuccess(data));
  } catch (error) {
    //console.log("error is ", error);
    dispatch(userOrdersFail(error?.response?.data?.message));
  }
};

export const orderDetail = (id) => async (dispatch) => {
  try {
    dispatch(orderDetailRequest());
    const { data } = await axios.get(`/api/v1/order/${id}`);
    //console.log("data is ", data);
    dispatch(orderDetailSuccess(data));
  } catch (error) {
    //console.log("error is ", error);
    dispatch(orderDetailFail(error?.response?.data?.message));
  }
};
