import { useEffect, useState } from "react";
import { createReview, getProduct } from "../../actions/productAction";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loader from "../layouts/Loader"; //mistake
//import { Fragment } from "react";
import { Carousel } from "react-bootstrap";
import MetaData from "../layouts/MetaData";
import { addCartItem } from "../../actions/cartAction";
import { Modal } from "react-bootstrap";
import { toast } from "react-toastify";
import { clearReviewSubmitted, clearErrors } from "../../slices/productSlice";
import ProductReviews from "./ProductReviews";

export default function ProductDetail() {
  const { product, loading, isReviewSubmitted, error } = useSelector(
    (state) => state.productState
  ); // here we are using destructuring to get product from productState

  const { user } = useSelector((state) => state.authState);

  const dispatch = useDispatch();

  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);

  const increateQty = () => {
    const count = document.querySelector(".count");
    console.log("selected value 1", count.valueAsNumber);
    if (product.stock === 0 || count.valueAsNumber >= product.stock) return; //user cant go beyond stock quantity
    console.log("selected value 2", count.valueAsNumber);
    const qty = count.valueAsNumber + 1;
    setQuantity(qty);
  };
  const decreaseQty = () => {
    const count = document.querySelector(".count");
    if (count.valueAsNumber == 1) return; //user cant go beyond stock quantity
    const qty = count.valueAsNumber - 1;
    setQuantity(qty);
  };

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [rating, setRating] = useState(1);
  const [comment, setComment] = useState("");

  const reviewHandler = () => {
    console.log(rating, comment);
    const formData = new FormData();
    formData.append("rating", rating);
    formData.append("comment", comment);
    formData.append("productId", id);
    dispatch(createReview(formData));
  };

  useEffect(() => {
    if (isReviewSubmitted) {
      handleClose();
      //dispatch(getProduct(id)); // 1 st step
      toast("Review Submitted Successfully", {
        type: "success",
        position: "bottom-center",
        onClose: () => dispatch(clearReviewSubmitted()),
      });
      //return;// removing this to ececute getProduct(id) means last if condition (!product._id || isReviewSubmitted) will execute
    }
    if (error) {
      handleClose();
      toast(error, {
        type: "error",
        position: "bottom-center",
        onClose: () => dispatch(clearErrors()),
      });
      return;
    }
    if (!product._id || isReviewSubmitted) {
      dispatch(getProduct(id));
    }
    //mistake
    //dispatch(getProduct(id));

    /* return () => {
      dispatch(clearProduct()); // infinite loop
    }; */
  }, [dispatch, id, isReviewSubmitted, error, product._id]);

  return (
    <>
      {loading || !product || product.length === 0 ? (
        <Loader />
      ) : (
        <>
          <MetaData title={`${product.name}`} />
          <div className="row f-flex justify-content-around">
            <div className="col-12 col-lg-5 img-fluid" id="product_image">
              <Carousel pause="hover">
                {product.images &&
                  product.images.map((image) => (
                    <Carousel.Item key={image._id}>
                      <img
                        className="d-block w-100"
                        src={image.image}
                        alt={product.name}
                        height="500"
                        width="500"
                      />
                    </Carousel.Item>
                  ))}
              </Carousel>
            </div>

            <div className="col-12 col-lg-5 mt-5">
              <h3>{product.name}</h3>
              <p id="product_id">Product # {product._id}</p>

              <hr />

              <div className="rating-outer">
                <div
                  className="rating-inner"
                  style={{ width: `${(product.ratings / 5) * 100}%` }}
                ></div>
              </div>
              <span id="no_of_reviews">{product.numOfReviews} Reviews</span>

              <hr />

              <p id="product_price">${product.price}</p>
              <div className="stockCounter d-inline">
                <span className="btn btn-danger minus" onClick={decreaseQty}>
                  -
                </span>

                <input
                  type="number"
                  className="form-control count d-inline"
                  value={quantity}
                  readOnly
                />

                <span className="btn btn-primary plus" onClick={increateQty}>
                  +
                </span>
              </div>
              {/* // if stock is 0 then we are disabling the button */}
              <button
                type="button"
                id="cart_btn"
                className="btn btn-primary d-inline ml-4"
                onClick={() => dispatch(addCartItem(product._id, quantity))} // it will add the product to cart
                disabled={product.stock === 0}
              >
                Add to Cart
              </button>

              <hr />

              <p>
                Status:{" "}
                <span
                  className={product.stock > 0 ? "greenColor" : "redColor"}
                  id="stock_status"
                >
                  {product.stock > 0 ? "In Stock" : "Out Of Stock"}
                </span>
              </p>

              <hr />

              <h4 className="mt-2">Description:</h4>
              <p>{product.description}</p>
              <hr />
              <p id="product_seller mb-3">
                Sold by: <strong>{product.seller}</strong>
              </p>

              {user ? (
                <button
                  onClick={handleShow}
                  id="review_btn"
                  type="button"
                  className="btn btn-primary mt-4"
                  data-toggle="modal"
                  data-target="#ratingModal"
                >
                  Submit Your Review
                </button>
              ) : (
                <div className="alert alert-danger mt-5" role="alert">
                  Login to submit your review
                </div>
              )}

              <div className="row mt-2 mb-5">
                <div className="rating w-50">
                  <div
                    className="modal fade"
                    id="ratingModal"
                    tabIndex="-1"
                    role="dialog"
                    aria-labelledby="ratingModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog" role="document">
                      <div className="modal-content">
                        <div className="modal-header">
                          <h5 className="modal-title" id="ratingModalLabel">
                            Submit Review
                          </h5>
                          <button
                            type="button"
                            className="close"
                            data-dismiss="modal"
                            aria-label="Close"
                          >
                            <span aria-hidden="true">&times;</span>
                          </button>
                        </div>
                        <div className="modal-body">
                          <button
                            className="btn my-3 float-right review-btn px-4 text-white"
                            data-dismiss="modal"
                            aria-label="Close"
                          >
                            Submit
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <Modal show={show} onHide={handleClose}>
                  <Modal.Header closeButton>
                    <Modal.Title>Submit Review</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <ul className="stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <li
                          key={star}
                          value={star}
                          onClick={() => setRating(star)}
                          className={`star ${star <= rating ? "orange" : ""}`}
                          onMouseOver={(e) => e.target.classList.add("yellow")}
                          onMouseOut={(e) =>
                            e.target.classList.remove("yellow")
                          }
                        >
                          <i className="fa fa-star"></i>
                        </li>
                      ))}
                    </ul>

                    <textarea
                      onChange={(e) => setComment(e.target.value)}
                      name="review"
                      id="review"
                      className="form-control mt-3"
                    ></textarea>
                  </Modal.Body>
                  <Modal.Footer>
                    <button
                      className="btn my-3 float-right review-btn px-4 text-white"
                      disabled={loading}
                      aria-label="Close"
                      onClick={reviewHandler}
                    >
                      Submit
                    </button>
                    <button onClick={handleClose}>Close</button>
                  </Modal.Footer>
                </Modal>
              </div>
            </div>
          </div>
          {product.reviews && product.reviews.length > 0 ? (
            <ProductReviews reviews={product.reviews} />
          ) : null}
        </>
      )}
    </>
  );
} // end of function ProductDetail

/* export default function ProductDetail() {
  const { product, loading } = useSelector((state) => state.productState);
  const dispatch = useDispatch();
  const { id } = useParams();

  useEffect(() => {
    dispatch(getProduct(id)); // Fetch product data
  }, [dispatch, id, product]);

  console.log("PRODUCT IS ",product);
  console.log("LOADING IS ",loading);
  return (
    <>{
      loading ? <Loader /> :
      <>
        <div className="row f-flex justify-content-around">
          <div className="col-12 col-lg-5 img-fluid" id="product_image">
            <img
              src={product.imageUrl || "/images/products/default.jpg"}
              alt={product.name}
              height="500"
              width="500"
            />
          </div>

          <div className="col-12 col-lg-5 mt-5">
            <h3>{product.name}</h3>
            <p id="product_id">Product # {product.id}</p>

            <hr />

            <div className="rating-outer">
              <div className="rating-inner" style={{ width: `${product.rating}%` }}></div>
            </div>
            <span id="no_of_reviews">({product.numOfReviews} Reviews)</span>

            <hr />

            <p id="product_price">${product.price}</p>
            <div className="stockCounter d-inline">
              <span className="btn btn-danger minus">-</span>
              <input
                type="number"
                className="form-control count d-inline"
                value="1"
                readOnly
              />
              <span className="btn btn-primary plus">+</span>
            </div>
            <button
              type="button"
              id="cart_btn"
              className="btn btn-primary d-inline ml-4"
            >
              Add to Cart
            </button>

            <hr />

            <p>Status: <span id="stock_status">{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></p>

            <hr />

            <h4 className="mt-2">Description:</h4>
            <p>{product.description}</p>
            
            <hr />
            <p id="product_seller mb-3">Sold by: <strong>{product.seller}</strong></p>

            <button
              id="review_btn"
              type="button"
              className="btn btn-primary mt-4"
              data-toggle="modal"
              data-target="#ratingModal"
            >
              Submit Your Review
            </button>


            <div className="row mt-2 mb-5">
              <div className="rating w-50">
                <div
                  className="modal fade"
                  id="ratingModal"
                  tabIndex="-1"
                  role="dialog"
                  aria-labelledby="ratingModalLabel"
                  aria-hidden="true"
                >
                  <div className="modal-dialog" role="document">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title" id="ratingModalLabel">
                          Submit Review
                        </h5>
                        <button
                          type="button"
                          className="close"
                          data-dismiss="modal"
                          aria-label="Close"
                        >
                          <span aria-hidden="true">&times;</span>
                        </button>
                      </div>
                      <div className="modal-body">
                        <ul className="stars">
                          {[...Array(5)].map((_, i) => (
                            <li key={i} className="star">
                              <i className="fa fa-star"></i>
                            </li>
                          ))}
                        </ul>

                        <textarea
                          name="review"
                          id="review"
                          className="form-control mt-3"
                        ></textarea>

                        <button
                          className="btn my-3 float-right review-btn px-4 text-white"
                          data-dismiss="modal"
                          aria-label="Close"
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
      }
    </>);
} */
