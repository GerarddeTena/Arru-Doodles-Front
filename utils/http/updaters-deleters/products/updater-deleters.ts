import {
  ResponseDeleteProductsManager,
  ResponsePutProductsManager,
} from '@interfaces/http-initializers/products-initializers';
import { HttpManager, ProductProps } from "@interfaces/interfaces";


// UPDATERS:
export const updateProductsDispatcher = (id: number, productsData: Partial<ProductProps>) => {
    return ResponsePutProductsManager(id, productsData);
}


// DELETERS:

export const deleteProductDispatcher: HttpManager<number|string, Response> = (id) => {
    return ResponseDeleteProductsManager(id);
}
