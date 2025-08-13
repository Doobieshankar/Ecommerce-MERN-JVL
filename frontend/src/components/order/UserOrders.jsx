/* import { useDispatch, useSelector } from "react-redux";
import Metadata from "../layouts/MetaData";
import { MDBDataTable } from "mdbreact";
import { userOrders as userOrdersAction } from "../../actions/orderAction";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function UserOrders() {
  const { userOrders = [] } = useSelector((state) => state.orderState);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(userOrdersAction);
  }, [dispatch]);

  const setOrders = () => {
    const data = {
      columns: [
        {
          label: "Order ID",
          field: "id",
          sort: "asc",
        },
        {
          label: "Number of Items",
          field: "numOfItems",
          sort: "asc",
        },
        {
          label: "Amount",
          field: "amount",
          sort: "asc",
        },
        {
          label: "Status",
          field: "status",
          sort: "asc",
        },
        {
          label: "Actions",
          field: "actions",
          sort: "asc",
        },
      ],
      rows: [],
    };
    console.log("we got userOrders", userOrders);
    userOrders != [] &&
      userOrders.forEach((userOrder) => {
        data.rows.push({
          id: userOrder._id,
          numOfItems: userOrder.orderItems.length,
          amount: `$${userOrder.totalPrice}`,
          status:
            userOrder.orderStatus &&
            userOrder.orderStatus.includes("Delivered") ? (
              <p style={{ color: "green" }}> {userOrder.orderStatus} </p>
            ) : (
              <p style={{ color: "red" }}> {userOrder.orderStatus} </p>
            ),
          actions: (
            <Link to={`/order/${userOrder._id}`} className="btn btn-primary">
              <i className="fa fa-eye"></i>
            </Link>
          ),
        });
      });

    return data;
  };
  return (
    <>
      <Metadata title={"My Orders"} />
      <h1 className="mt-5">My Orders</h1>
      <MDBDataTable
        className="px-3"
        bordered
        hover
        striped
        data={setOrders()}
      />
    </>
  );
}
 */

import { useDispatch, useSelector } from "react-redux";
import Metadata from "../layouts/MetaData";
import { MDBDataTable } from "mdbreact";
import { userOrders as userOrdersAction } from "../../actions/orderAction";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function UserOrders() {
  const { userOrders = [] } = useSelector((state) => state.orderState);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(userOrdersAction());
  }, [dispatch]);

  const setOrders = () => ({
    columns: [
      { label: "Order ID", field: "id", sort: "asc" },
      { label: "Number of Items", field: "numOfItems", sort: "asc" },
      { label: "Amount", field: "amount", sort: "asc" },
      { label: "Status", field: "status", sort: "asc" },
      { label: "Actions", field: "actions", sort: "asc" },
    ],
    rows: userOrders.map((userOrder) => ({
      id: userOrder._id,
      numOfItems: userOrder.orderItems.length,
      amount: `$${userOrder.totalPrice}`,
      status: userOrder.orderStatus.includes("Delivered") ? (
        <p style={{ color: "green" }}> {userOrder.orderStatus} </p>
      ) : (
        <p style={{ color: "red" }}> {userOrder.orderStatus} </p>
      ),
      actions: (
        <Link to={`/order/${userOrder._id}`} className="btn btn-primary">
          <i className="fa fa-eye"></i>
        </Link>
      ),
    })),
  });

  return (
    <>
      <Metadata title={"My Orders"} />
      <h1 className="mt-5">My Orders</h1>
      <MDBDataTable
        className="px-3"
        bordered
        hover
        striped
        data={setOrders()}
      />
    </>
  );
}
