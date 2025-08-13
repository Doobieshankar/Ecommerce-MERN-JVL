import { useEffect, useState } from "react";
import MetaData from ".././layouts/MetaData";
import { getProducts } from "../../actions/productsAction";
import { useDispatch, useSelector } from "react-redux";
import Loader from ".././layouts/Loader";
import Product from "./Product";
import { toast } from "react-toastify";
import Pagination from "react-js-pagination";
import { useParams } from "react-router-dom";//i made a error bcz i forgot to import useParams from react-router-dom
import Slider from "rc-slider";
import Tooltip from 'rc-tooltip';
import "rc-slider/assets/index.css";
import 'rc-tooltip/assets/bootstrap.css';
export default function ProductSearch() {
  const dispatch = useDispatch(); //for calling action

  const { products, loading, error, productsCount, resPerPage } = useSelector(
    (state) => state.productsState
  );
  
  const [ currentPage, setCurrentPage ] = useState(1);
  const [ price,setPrice ] = useState([1,1000]);
  const [ priceChange,setPriceChange ] = useState(price);
  const [ category,setCategory ] = useState(null);
  const [ rating,setRating ] = useState(null);

  const setCurrentPageNo = (pageNo) => {
    setCurrentPage(pageNo);
  };

  const { keyword } = useParams();

  const categories = [
    'Electronics',
    'Mobile Phones',
    'Laptops',
    'Accessories',
    'Headphones',
    'Food',
    'Books',
    'Clothes/Shoes',
    'Sports',
    'Outdoor',
    'Home'
  ];

  useEffect(() => {
    if (error) {
      return toast.error(`${error}`, {
        //we need to return this here otherwise it will not work goes into a loop
        position: "bottom-center",
      });
    }
    //toast("Welcome to Ecommerce");
    dispatch(getProducts(keyword , price, category , rating ,currentPage)); //for calling action getProducts from productsAction file
  }, [dispatch, error , currentPage , keyword, price , priceChange, category , rating]); // dependencies for useEffect redux toolkit reloads the component when any of these changes

  return (
    <>
      {
        loading ? ( //if loading becomes true it will show loader otherwise it will show products fragment
          <Loader />
        ) : (
          <>
            <MetaData title={"Buy Best Products"} />{" "}
            {/* //for meta data title and description  */}
            <h1 id="products_heading">Search Products</h1>
            <section id="products" className="container mt-5">
              {" "}
              {/* inside row place only one div and remove all the divs */}
              <div className="row">
                <div className="col-6 col-md-3 mb-5 mt-5">
                  {/* //for price filter */}
                  <div className="px-5" onMouseUp={() => setPriceChange(price)}>
                    <Slider 
                      range = {true}
                      marks = {
                        {
                          1: "1$",
                          1000: "1000$",
                        }
                      }
                      min = {1}
                      max = {1000}
                      defaultValue = {price}
                      cancelable= {false}
                      onChangeComplete={(price) =>{
                          setPrice(price)
                        }
                      }
                      handleRender={
                        renderProps => {
                          return (
                            <Tooltip 
                              overlay = {`$ ${renderProps.props[`aria-valuenow`]}`}
                            >
                              <div {...renderProps.props}></div>
                            </Tooltip>
                          )
                        }
                      }
                    />
                  </div>

                  <hr className="my-5"/>

                  {/* //for category filter */}
                  <div className="mt-5">
                    <h4 className="mb-3">Categories</h4>
                    <ul className="pl-0">
                      {categories.map(category => 
                        <li
                          style={{ cursor: "pointer", listStyleType: "none" }}
                          key={category}
                          onClick={() => {
                            setCategory(category);
                          }}
                        >
                          {category}
                        </li>
                      )}
                    </ul>
                    
                  </div>
                  {/* //for rating filter */}
                  <hr className="my-5"/>
                  
                  <div className="mt-5">
                    <h3 className="mb-3">Ratings</h3>
                    <ul className="pl-0">
                      {[5,4,3,2,1].map(star => 
                        <li
                          style={{ cursor: "pointer", listStyleType: "none" }}
                          key={star}
                          onClick={() => {
                            setRating(star);
                          }}
                        >
                          <div className="rating-outer">
                            <div
                              className="rating-inner"
                              style={{ width: `${star * 20}%` }}
                            ></div>
                          </div>
                          {star} stars
                        </li>
                      )}
                    </ul>
                  </div>

                </div>
                <div className="col-6 col-md-9">
                  <div className="row">
                    {products &&
                    products.map((product) => (
                      <Product col={4} product={product} key={product._id} />
                    ))}
                  </div>
                </div>
                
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
