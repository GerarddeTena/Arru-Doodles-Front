import {
  AsyncFunctionWithMultipleArgs,
  FunctionWithoutArgs,
  HttpManager,
  LogInProps,
  ProductProps,
  UserProps,
} from '@interfaces/interfaces';
import {
  FetchBuilderProps,
  FetchByIdBuilderProps,
  OptionsBuilder,
} from '@utils/http/http-initializers/initializers';

export type ResponseDeleteProps = HttpManager<string | number, Response>;

// Products:
export type ResponsePutProdManagerProps = AsyncFunctionWithMultipleArgs<
  [string | number, Partial<ProductProps>, ProductProps]
>;

export type FetchBuilderByIdProps = FetchByIdBuilderProps<
  string | number | undefined,
  RequestInit,
  Response
>;

export type ResponsePostProdManager = HttpManager<ProductProps | FormData, ProductProps>;
export type ResponseGetProdManager = FunctionWithoutArgs<Promise<ProductProps[]>>;
export type ResponseGetProdById = HttpManager<string | number, ProductProps>;
export type FetchBuildProps = FetchBuilderProps<RequestInit, Response>;
export type PutProductProds = OptionsBuilder<Partial<ProductProps>, RequestInit>;
export type PostProductProds = OptionsBuilder<ProductProps | FormData, RequestInit>;

// Users:
export type UpdateUsersResponseProps = AsyncFunctionWithMultipleArgs<
  [number, Partial<UserProps>, UserProps]
>;
export type ResponseUserLoginProps = HttpManager<UserProps, LogInProps>;
export type ResponsePostUserProps = HttpManager<UserProps, UserProps>;
export type ResponseGetUsersProps =  HttpManager<RequestInit, UserProps[]>;4
export type ResponseGetUserByIdProps = HttpManager<string | number | undefined, UserProps>