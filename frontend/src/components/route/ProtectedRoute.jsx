/* import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Loader from "../layouts/Loader";
// eslint-disable-next-line react/prop-types
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useSelector((state) => state.authState);

  if (!isAuthenticated && !loading) {
    return <Navigate to={"/login"} />;
  }

  if (isAuthenticated) {
    return children;
  }

  if (loading) {
    return <Loader />;
  }
}
 */
/* 
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Loader from "../layouts/Loader";

export default function ProtectedRoute({ children, isAdmin }) {
  const { isAuthenticated, loading, user } = useSelector(
    (state) => state.authState
  );

  if (!isAuthenticated && !loading) {
    // Redirect to login if the user is not authenticated
    //alert("not is authenticated");
    return <Navigate to="/login" />;
  }

  if (loading) {
    // Display a loader if the authentication state is still being determined

    return <Loader />;
  }

  if (isAdmin === true && user?.role !== "admin") {
    // redirects to home if the user is not admin
    //alert("not authorized");
    return <Navigate to={"/"} />;
  }

  // Render the protected content if authenticated

  return children;
}

// PropTypes validation
ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  isAdmin: PropTypes.bool,
};

ProtectedRoute.defaultProps = {
  isAdmin: false,
}; */

import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Loader from "../layouts/Loader";

export default function ProtectedRoute({ children, isAdmin }) {
  const { isAuthenticated, loading, user } = useSelector(
    (state) => state.authState
  );

  if (loading) {
    // Display loader while verifying authentication
    return <Loader />;
  }

  if (!isAuthenticated) {
    // Redirect to login if user is not authenticated
    return <Navigate to="/login" />;
  }

  if (isAdmin && user?.role !== "admin") {
    // Redirect to home if the user is not an admin
    return <Navigate to="/" />;
  }

  // Render the protected content if all conditions are met
  return children;
}

// Default props
ProtectedRoute.defaultProps = {
  isAdmin: false,
};

// PropTypes validation
ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  isAdmin: PropTypes.bool,
};
