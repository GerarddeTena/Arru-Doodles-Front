import {
  FetchBuilderByIdProps,
  FetchBuildProps,
  PostProductProds,
  PutProductProds,
  ResponseDeleteProps,
  ResponseGetProdById,
  ResponseGetProdManager,
  ResponsePostProdManager,
  ResponsePutProdManagerProps,
} from '@interfaces/http-interfaces';
import { ProductProps } from '@interfaces/interfaces';
import {
  DeleteOptions,
  GetOptions,
  handleResponse,
  UrlBuilder,
} from '@utils/http/http-initializers/initializers';

/*  BUILDERS:  */

// Options:
export const PostOptionsProducts: PostProductProds = (data) => {
  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    // Envío multipart/form-data: NO establecer Content-Type ni stringify
    return { method: 'POST', body: data };
  }

  // Envío JSON: establecer header y stringify
  return {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  };
};

export const PutOptionsProducts: PutProductProds = (data) => ({
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

// Fetches:

export const FetchProductsBuilder: FetchBuildProps = async (options) => {
  return await fetch(UrlBuilder('Products'), options);
};

export const FetchProductsBuilderById: FetchBuilderByIdProps = async (id, options) => {
  return await fetch(UrlBuilder(`Products/${id}`), options);
};

/* RESPONSE MANAGING METHODS: */

// GET all Products:

export const ResponseGetProductsManager: ResponseGetProdManager = async () => {
  const res = await FetchProductsBuilder(GetOptions());
  return handleResponse<ProductProps[]>(res, 'GET');
};

// GET by ID:

export const ResponseProductByIdManager: ResponseGetProdById = async (productId) => {
  const res = await FetchProductsBuilderById(productId, GetOptions());
  return handleResponse<ProductProps>(res, 'GET');
};

// POST:

export const ResponsePostProductsManager: ResponsePostProdManager = async (productData) => {
  const res = await FetchProductsBuilder(PostOptionsProducts(productData));
  return handleResponse<ProductProps>(res, 'POST');
};

// PUT:
export const ResponsePutProductsManager: ResponsePutProdManagerProps = async (
  productId,
  userData
) => {
  const res = await FetchProductsBuilderById(productId, PutOptionsProducts(userData));
  return handleResponse<ProductProps>(res, 'PUT');
};

// DELETE:
export const ResponseDeleteProductsManager: ResponseDeleteProps = async (productId) => {
  const res = await FetchProductsBuilderById(productId, DeleteOptions());
  return handleResponse<Response>(res, 'DELETE');
};
