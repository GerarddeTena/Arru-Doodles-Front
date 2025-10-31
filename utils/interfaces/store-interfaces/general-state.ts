import {
    GetStoreMethod,
    SetStoreMethod,
    StoreGetters,
    StoreSetters
} from "@interfaces/store-interfaces/general-state-methods";
import {ProductProps, UserProps} from "@interfaces/interfaces";

export interface UsersPropsInterface {
    id: number;
    userName: string;
    email: string;
    password: string;
    role: string;
}

export interface ProductsPropsInterface {
    productId: number;
    productName: string;
    productPrice: string;
    stock: number;
    productImage: string;
    productDescription: string;
}

// General State:
export type Store = {
    users: UserProps [];
    products: ProductProps [];
}


export type SetStore = { setStore: SetStoreMethod; };
export type GetStore = { getStore: GetStoreMethod; };

export type GeneralState = {
    store: Store;
    actions: {
        setters: StoreSetters,
        getters: StoreGetters
    }
}

export type GeneralStateProps = SetStore & GetStore;
export type StateOfComponents = { (props: GeneralStateProps): GeneralState };


