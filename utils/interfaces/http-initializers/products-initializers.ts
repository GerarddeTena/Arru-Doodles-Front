import {
  DeleteOptions,
  FetchBuilderProps,
  FetchByIdBuilderProps,
  GetOptions,
  handleResponse,
  OptionsBuilder,
  UrlBuilder,
} from '@interfaces/http-initializers/initializers';
import {
  AsyncFunctionWithMultipleArgs,
  FunctionWithoutArgs,
  HttpManager,
  ProductProps,
} from '@interfaces/interfaces';

/*  BUILDERS:  */

// Options:
export const PostOptionsProducts: OptionsBuilder<ProductProps | FormData, RequestInit> = (data) => {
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

export const PutOptionsProducts: OptionsBuilder<Partial<ProductProps>, RequestInit> = (data) => ({
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

// Fetches:

export const FetchProductsBuilder: FetchBuilderProps<RequestInit, Response> = async (options) => {
  return await fetch(UrlBuilder('Products'), options);
};

export const FetchProductsBuilderById: FetchByIdBuilderProps<
  string | number | undefined,
  RequestInit,
  Response
> = async (id, options) => {
  return await fetch(UrlBuilder(`Products/${id}`), options);
};

/* RESPONSE MANAGING METHODS: */

// GET all Products:

export const ResponseGetProductsManager: FunctionWithoutArgs<
  Promise<ProductProps[]>
> = async () => {
  const res = await FetchProductsBuilder(GetOptions());
  return handleResponse<ProductProps[]>(res, 'GET');
};

// GET by ID:

export const ResponseProductByIdManager: HttpManager<string | number, ProductProps> = async (
  productId
) => {
  const res = await FetchProductsBuilderById(productId, GetOptions());
  return handleResponse<ProductProps>(res, 'GET');
};

// POST:

export const ResponsePostProductsManager: HttpManager<
  ProductProps | FormData,
  ProductProps
> = async (productData) => {
  const res = await FetchProductsBuilder(PostOptionsProducts(productData));
  return handleResponse<ProductProps>(res, 'POST');
};

// PUT:
export const ResponsePutProductsManager: AsyncFunctionWithMultipleArgs<
  [string | number, Partial<ProductProps>, ProductProps]
> = async (productId, userData) => {
  const res = await FetchProductsBuilderById(productId, PutOptionsProducts(userData));
  return handleResponse<ProductProps>(res, 'PUT');
};

// DELETE:
export const ResponseDeleteProductsManager: HttpManager<string | number, Response> = async (
  productId
) => {
  const res = await FetchProductsBuilderById(productId, DeleteOptions());
  return handleResponse<Response>(res, 'DELETE');
};
