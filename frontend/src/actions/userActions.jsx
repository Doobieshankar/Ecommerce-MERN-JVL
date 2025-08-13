import {
  clearError,
  forgotPasswordFail,
  forgotPasswordRequest,
  forgotPasswordSuccess,
  loadUserFail,
  loadUserRequest,
  loadUserSuccess,
  loginFail,
  loginRequest,
  loginSuccess,
  logoutFail,
  logoutSuccess,
  registerFail,
  registerRequest,
  registerSuccess,
  resetPasswordFail,
  resetPasswordRequest,
  resetPasswordSuccess,
  updatePasswordFail,
  updatePasswordRequest,
  updatePasswordSuccess,
  updateProfileFail,
  updateProfileRequest,
  updateProfileSuccess,
} from "../slices/authSlice";
import axios from "axios";

export const login = (email, password) => async (dispatch) => {
  try {
    console.log("its email " + email);
    console.log("its password " + password);

    dispatch(loginRequest());
    const { data } = await axios.post("/api/v1/login", {
      email: email,
      password: password,
    });
    dispatch(loginSuccess(data));
  } catch (error) {
    dispatch(loginFail(error.response.data.message));
  }
};

export const clearAuthError = () => (dispatch) => {
  dispatch(clearError());
};

export const register = (userData) => async (dispatch) => {
  try {
    //console.log("its userData ", userData);
    dispatch(registerRequest());

    const config = {
      headers: {
        "Content-type": "multipart/form-data",
      }, //enctype="multipart/form-data"
    }; //for uploading image in backend from frontend

    const { data } = await axios.post("/api/v1/register", userData, config); //for uploading image in backend from frontend
    dispatch(registerSuccess(data));
  } catch (error) {
    dispatch(registerFail(error.response?.data?.message || "an error occured"));
  }
};

export const loadUser = () => async (dispatch) => {
  try {
    dispatch(loadUserRequest());

    const { data } = await axios.get(`/api/v1/myprofile`);

    dispatch(loadUserSuccess(data));
  } catch (error) {
    dispatch(loadUserFail(error?.response?.data?.message || error.message));
    //console.log(error, " error happeed dude");
  }
};

export const logout = () => async (dispatch) => {
  try {
    await axios.get(`/api/v1/logout`);
    dispatch(logoutSuccess());
  } catch (error) {
    //console.log("error is ", error);
    dispatch(logoutFail(error?.response?.data?.message || error.message));
  }
};

export const updateProfile = (userData) => async (dispatch) => {
  try {
    dispatch(updateProfileRequest());
    const config = {
      headers: {
        "Content-type": "multipart/form-data",
      }, //enctype="multipart/form-data"
    };
    //console.log("its userData %%% ", userData);
    const { data } = await axios.put("/api/v1/update", userData, config);
    //console.log("updating data is ", data);
    dispatch(updateProfileSuccess(data));
  } catch (error) {
    dispatch(updateProfileFail(error.response.data.message));
  }
};

export const updatePassword = (formData) => async (dispatch) => {
  try {
    dispatch(updatePasswordRequest());
    const config = {
      headers: {
        "Content-type": "application/json",
      },
    };
    await axios.put("/api/v1/password/change", formData, config);
    dispatch(updatePasswordSuccess());
  } catch (error) {
    //console.log("error is ", error);
    dispatch(
      updatePasswordFail(error.response?.data?.message || error.message)
    );
  }
};

export const forgotPassword = (formData) => async (dispatch) => {
  try {
    dispatch(forgotPasswordRequest());
    const config = {
      headers: {
        "Content-type": "application/json",
      },
    };
    const { data } = await axios.post(
      "/api/v1/password/forgot",
      formData,
      config
    );
    dispatch(forgotPasswordSuccess(data));
  } catch (error) {
    //console.log("error is ", error);
    dispatch(
      forgotPasswordFail(error.response?.data?.message || error.message)
    );
  }
};

export const resetPassword = (formData, token) => async (dispatch) => {
  try {
    dispatch(resetPasswordRequest());
    const config = {
      headers: {
        "Content-type": "application/json",
      },
    };
    const { data } = await axios.post(
      `/api/v1/password/reset/${token}`,
      formData,
      config
    );
    dispatch(resetPasswordSuccess(data));
  } catch (error) {
    //console.log("error is ", error);
    dispatch(resetPasswordFail(error.response?.data?.message || error.message));
  }
};
