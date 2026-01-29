import { useQuery } from "@tanstack/react-query";
import { getProductsCategory } from "../services/ProductApi";

const useProductsByCategory = (category) => {
  return useQuery({
    queryKey: ["products", category],
    queryFn: () => getProductsCategory(category),
  });
};

export default useProductsByCategory;
