/* import { useEffect } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";

import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import Sidebar from "./Sidebar";
import Loader from "../layouts/Loader";
import { MDBDataTable } from "mdbreact";
import { getAdminProducts } from "../../actions/productsAction";
import { clearError as adminClearError } from "../../slices/productsSlices";

export default function ProductList() {
  const {
    products = [],
    loading = true,
    error,
  } = useSelector((state) => state.productsState);

  const setProducts = () => {
    const data = {
      columns: [
        {
          label: "ID",
          field: "id",
          sort: `asc`,
        },
        {
          label: "Name",
          field: "name",
          sort: `asc`,
        },
        {
          label: "Price",
          field: "price",
          sort: `asc`,
        },
        {
          label: "Stock",
          field: "stock",
          sort: `asc`,
        },
        {
          label: "Action",
          field: "action",
          sort: `asc`,
        },
      ],
      rows: [],
    };

    products.length !== 0 &&
      products.forEach((product) => {
        data.rows.push({
          id: product._id,
          name: product.name,
          price: `$${product.price}`,
          stock: product.stock,
          actions: (
            <>
              <Link
                to={`/admin/product/${product._id}`}
                className="btn btn-primary"
              >
                <i className="fa fa-pencil"></i>
              </Link>
              <Button className="btn btn-danger py-1 px-2 ml-2">
                <i className="fa fa-trash"></i>
              </Button>
            </>
          ),
        });
      });

    return data;
  };

  const dispatch = useDispatch();

  useEffect(() => {
    if (error) {
      toast(error, {
        position: "bottom-center",
        type: "error",
        onOpen: () => {
          dispatch(adminClearError());
        },
      });
    }
    dispatch(getAdminProducts());
  }, [dispatch, error]);

  return (
    <div className="row">
      <div className="col-12 col-md-3 col-lg-2 bg-light vh-100">
        <Sidebar />
      </div>
      <div className="col-12 col-md-9 col-lg-10">
        <h1 className="my-4">Product Lists</h1>
        <>
          {loading || products.length === 0 ? (
            <Loader />
          ) : (
            <MDBDataTable
              data={setProducts()}
              bordered
              striped
              hover
              className="px-3 "
            />
          )}
        </>
      </div>
    </div>
  );
}
 */

import { useEffect } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { clearError } from "../../slices/productsSlices";
import { getAdminProducts } from "../../actions/productsAction";
import Sidebar from "./Sidebar";
import Loader from "../layouts/Loader";
import { MDBDataTable } from "mdbreact"; // Corrected Import

export default function ProductList() {
  //console.log(useSelector((state) => state));
  //console.log({ Sidebar, Loader, MDBDataTable });

  const {
    products = [],
    loading = true,
    error,
  } = useSelector((state) => state.productsState);

  /*const setProducts = () => {
    const data = {
      columns: [
        { label: "ID", field: "id", sort: `asc` },
        { label: "Name", field: "name", sort: `asc` },
        { label: "Price", field: "price", sort: `asc` },
        { label: "Stock", field: "stock", sort: `asc` },
        { label: "Action", field: "action", sort: `asc` },
      ],
      rows: products.map((product) => ({
        id: product._id,
        name: product.name,
        price: `$${product.price}`,
        stock: product.stock,
        actions: (
          <>
            <Link
              to={`/admin/product/${product._id}`}
              className="btn btn-primary"
            >
              <i className="fa fa-pencil"></i>
            </Link>
            <Button className="btn btn-danger py-1 px-2 ml-2">
              <i className="fa fa-trash"></i>
            </Button>
          </>
        ),
      })),
    };

    return data;
  }; 
  */

  const setProducts = () => {
    const data = {
      columns: [
        {
          label: "ID",
          field: "id",
          sort: "asc",
        },
        {
          label: "Name",
          field: "name",
          sort: "asc",
        },
        {
          label: "Price",
          field: "price",
          sort: "asc",
        },
        {
          label: "Stock",
          field: "stock",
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

    products.forEach((product) => {
      data.rows.push({
        id: product._id,
        name: product.name,
        price: `$${product.price}`,
        stock: product.stock,
        actions: (
          <div>
            <Link
              to={`/admin/product/${product._id}`}
              className="btn btn-primary"
            >
              {" "}
              <i className="fa fa-pencil"></i>
            </Link>
            <Button className="btn btn-danger py-1 px-2 ml-2">
              <i className="fa fa-trash"></i>
            </Button>
          </div>
        ),
      });
    });

    return data;
  };
  const dispatch = useDispatch();

  useEffect(() => {
    if (error) {
      toast(error, {
        position: "bottom-center",
        type: "error",
        onOpen: () => {
          dispatch(clearError());
        },
      });
    }
    console.log("condition ", !loading || products.length === 0);

    if (loading || products.length === 0) dispatch(getAdminProducts()); //disabling this because if we update the products it will not show the updated products
    //dispatch(getAdminProducts());
  }, [dispatch, error, loading, products]);

  return (
    <div className="row">
      <div className="col-12 col-md-3 col-lg-2 bg-light">
        <Sidebar />
      </div>
      <div className="col-12 col-md-9 col-lg-10">
        <h1 className="my-4">Product Lists</h1>
        {loading || products.length === 0 ? (
          <Loader />
        ) : (
          <MDBDataTable
            data={setProducts()}
            bordered
            striped
            hover
            className="px-3"
          />
        )}
      </div>
    </div>
  );
}
