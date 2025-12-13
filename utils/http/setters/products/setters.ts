import {ResponsePostProductsManager} from "@utils/http/http-initializers/products-initializers";
import {ProductProps} from "@interfaces/interfaces";

export const setProductsDispatcher = (productData: ProductProps | FormData) => {
    const res = ResponsePostProductsManager(productData);
    return {success: res.then(p => p), error: 'Error fetching products'};
}