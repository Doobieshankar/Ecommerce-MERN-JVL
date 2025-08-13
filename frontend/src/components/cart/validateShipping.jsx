import { toast } from "react-toastify";
const validateShipping = (shippingInfo, navigate) => {
  if (
    !shippingInfo.address ||
    !shippingInfo.city ||
    !shippingInfo.phoneNo ||
    !shippingInfo.postalCode ||
    !shippingInfo.country ||
    !shippingInfo.state
  ) {
    toast.error("Please fill the shipping info", { position: "bottom-center" });
    navigate("/shipping");
    return false;
  }
  return true;
};
export default validateShipping;
