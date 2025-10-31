import {ResponsePostProductsManager} from "@interfaces/http-initializers/products-initializers";
import {ProductProps} from "@interfaces/interfaces";

export const setProductsDispatcher = (productData: ProductProps | FormData) => {
    return ResponsePostProductsManager(productData);
}