import { useEffect, useState } from "react";
import MetaData from "./layouts/MetaData";
import { getProducts } from "../actions/productsAction";
import { useDispatch, useSelector } from "react-redux";
import Loader from "./layouts/Loader";
import Product from "./product/Product";
import { toast } from "react-toastify";
import Pagination from "react-js-pagination";


export default function Home() {
  const dispatch = useDispatch(); //for calling action

  const { products, loading, error, productsCount, resPerPage } = useSelector(
    (state) => state.productsState
  ); //for getting products from state productsState in slice file
  //console.log(products, loading);
  const [currentPage, setCurrentPage] = useState(1);

  //console.log("count is ",productsCount," resPerPage is ",resPerPage);
  //console.log("currentPage is ",currentPage);

  const setCurrentPageNo = (pageNo) => {
    setCurrentPage(pageNo);
  };
  useEffect(() => {
    if (error) {
      return toast.error(`${error}`, {
        //we need to return this here otherwise it will not work goes into a loop
        position: "bottom-center",
      });
    }
    //toast("Welcome to Ecommerce");
    dispatch(getProducts(null, null, null, null, currentPage)); //for calling action getProducts from productsAction file
  }, [dispatch, error, currentPage]);

  return (
    <>
      {
        loading ? ( //if loading becomes true it will show loader otherwise it will show products fragment
          <Loader />
        ) : (
          <>
            <MetaData title={"Buy Best Products"} />{" "}
            {/* //for meta data title and description  */}
            <h1 id="products_heading">Latest Products</h1>
            <section id="products" className="container mt-5">
              {" "}
              {/* inside row place only one div and remove all the divs */}
              <div className="row">
                {products &&
                  products.map((product) => (
                    <Product product={product} key={product._id} />
                  ))}
              </div>
            </section>
            {productsCount > 0 && productsCount > resPerPage ? (
              <div className="d-flex justify-content-center mt-5">
                <Pagination
                  activePage={currentPage}
                  onChange={setCurrentPageNo}
                  itemsCountPerPage={resPerPage}
                  totalItemsCount={productsCount}
                  nextPageText={"Next"}
                  firstPageText={"First"}
                  lastPageText={"Last"}
                  itemClass={"page-item"}
                  linkClass={"page-link"}
                />
              </div>
            ) : null}
          </>
        )
        //now react will render this loading page fastly
      }
    </>
  );
}
