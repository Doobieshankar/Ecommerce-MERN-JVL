import PropTypes from 'prop-types';

import { Link } from 'react-router-dom';

function Product({ product,col }) {
    //console.log("it is product ",product);
    //i made a mistake here that we should not place these components in another fragment or we will get an error 
    //if we pass the props in a fragment
    return ( //it is working inside a empty fragment you can clearly see
            <>
                <div className={`col-sm-12 col-md-6 col-lg-${col} my-3` }> {/* // lets make this design dynamic */}
                    <div className="card p-3 rounded">
                      <img
                        className="card-img-top mx-auto"
                        src={ product.images[0].image }
                        alt={ product.name }
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title">
                          <Link to={`/product/${product._id}`}>
                            {product.name}
                          </Link>
                        </h5>
                        <div className="ratings mt-auto">
                          <div className="rating-outer">
                            <div className="rating-inner" style={{width: `${(product.ratings / 5) * 100}%`}}></div> 
                            {/* // now we are going to make it dynamic for rating inner width by using javascript */}
                          </div>
                          <span id="no_of_reviews">({ product.numOfReviews } Reviews)</span>
                        </div>
                        <p className="card-text">$ { product.price } </p>
                        <Link to={`/product/${product._id}`} id="view_btn" className="btn btn-block">
                          View Details
                        </Link>
                      </div>
                    </div>
                </div>
            </>
    )
}

Product.propTypes = {
  product: PropTypes.object.isRequired,
  col: PropTypes.number
};

/* Product.defaultProps = {
  product: null,
}; */

export default Product;