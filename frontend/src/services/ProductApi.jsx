import { axiosInstance } from "../config/axiosInstance"

export const getProductsCategory = async (category)=> {
    const res = await axiosInstance.get(`/products?category=${category}`);
    return res.data.products;
}
