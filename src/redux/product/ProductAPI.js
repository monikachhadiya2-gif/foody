import axios from "axios";
import { PRODUCT_API } from "../../Constant/ApiConstant";

// GET
export const fetchProductsAPI = async () => {
  const res = await axios.get(PRODUCT_API);
  return res.data;
};

// ADD
export const addProductAPI = async (data) => {
  const res = await axios.post(PRODUCT_API, data);
  return res.data;
};

// UPDATE
export const updateProductAPI = async (id, data) => {
  const res = await axios.put(`${PRODUCT_API}/${id}`, data);
  return res.data;
};

// DELETE
export const deleteProductAPI = async (id) => {
  await axios.delete(`${PRODUCT_API}/${id}`);
  return id;
};
