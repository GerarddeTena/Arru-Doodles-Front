import { FormEventHandler, ReactNode } from 'react';
// @ts-ignore
import { StaticImageData } from 'next/image';
import { IconType } from 'react-icons';
import { Variants } from 'motion/react';


export type LanguagesProps = {
  id: string;
  flag: StaticImageData;
};

export type UserProps = {
  userId?: string;
  userName?: string;
  email: string;
  password: string;
};

export type ProductProps = {
  productId?: number;
  productName: string;
  productDescription: string;
  productPrice: number;
  productImage: string;
  stock: number;
};

// General Methods:
export const API_URL: string | undefined = process.env.BASE_URL ?? 'http://localhost:5000/api';

// Methods Types:

export type LogInProps = { token: string; id: number };

export type AsyncFunctionWithMultipleArgs<T extends unknown[]> = T extends [
    ...infer Args,
    infer ReturnType,
  ]
  ? (...args: Args) => ReturnType extends void ? Promise<void> : Promise<ReturnType>
  : never;

export type FunctionWithMultipleArgs<T extends unknown[]> = T extends [
    ...infer Args,
    infer ReturnType,
  ]
  ? (...args: Args) => ReturnType
  : never;

export type FunctionWithoutArgs<T> = () => T;
export type HttpManager<T, K> = AsyncFunctionWithMultipleArgs<[T,K]>

// Props Types:

export type Icons = {
  key: string,
  icon: IconType,
  redirect: string
}
export type CloudinaryLinkProps = { id: string; idNum: string; cardName: string;};
export type CloudinaryCardsProps<T extends string = string> = {
  [K in T]: CloudinaryLinkProps[];
}
export type CloudinaryLinkBuilderProps<T, K> = FunctionWithMultipleArgs<[T, K]>;
export interface NavLinksType<T> {
  id?: string | number | undefined;
  text: string;
  link: string;
  icon?: T;
}
export type MenuHeaderNavLinksProps = {
  id?: string | number | undefined;
  text: string;
  link: string;
  icon?: ReactNode;
}
export type LocalLinkProps = { id: number; image: StaticImageData };


  export interface PathProps {
  d?: string
  variants: Variants
  transition?: { duration: number }
}

export type FormComponentProps = {handleSubmit: FormEventHandler<HTMLFormElement>};
export type ModalTriggerProps = {(): void};
export type ModalProps = {opened: boolean; onClose: () => void};