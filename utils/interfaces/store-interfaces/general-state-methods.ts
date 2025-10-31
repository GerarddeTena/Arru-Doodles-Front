import {
  FunctionWithMultipleArgs,
  HttpManager,
  ProductProps,
  UserProps,
} from '@interfaces/interfaces';
import { Store } from '@interfaces/store-interfaces/general-state';

export type SetStoreMethod = FunctionWithMultipleArgs<[Partial<Store>, void]>;
export type GetStoreMethod = () => Store;

export type StoreSetters = {
  updateUserDispatcher: HttpManager<UserProps, UserProps[]>;
  deleteUserDispatcher: HttpManager<UserProps, UserProps[]>;
  deleteProductsDispatcher: HttpManager<ProductProps, ProductProps[]>;
};

export type StoreGetters = {
  getUserDispatcher: () => UserProps[];
  getUserByIdDispatcher: HttpManager<string | number, UserProps>;
  getProductsDispatcher: () => ProductProps[];
  getProductByIdDispatcher: HttpManager<string | number, ProductProps>;
};

// REFACTORED API REQUESTS METHODS:

type WriteStoreProps = HttpManager<Partial<ReturnType<() => Store>>, void>;
type WithStoreMethodsReturnType = { write: WriteStoreProps; read: GetStoreMethod };
type WithStoreGeneric<K, T, P> = { (...args: [K, T]): P };

export type WithStoreType = WithStoreGeneric<
  GetStoreMethod,
  SetStoreMethod,
  WithStoreMethodsReturnType
>;
