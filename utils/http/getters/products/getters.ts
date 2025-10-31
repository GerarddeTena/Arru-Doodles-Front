import { ResponseGetProductsManager, ResponseProductByIdManager } from "@interfaces/http-initializers/products-initializers";
import { FunctionWithoutArgs, ProductProps } from '@interfaces/interfaces';

export const getAllProductsDispatcher: FunctionWithoutArgs<Promise<ProductProps[]>> = () => {
  return ResponseGetProductsManager();
};
export const getProductByIdDispatcher = (productId: string | number) => {
    return ResponseProductByIdManager(productId);
}