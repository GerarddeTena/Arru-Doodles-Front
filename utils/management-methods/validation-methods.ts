 import { ProductProps, UserProps } from '@interfaces/interfaces';

 export const normalizeProduct = (p: unknown): ProductProps | null => {
  const obj = p && typeof p === 'object' ? (p as Record<string, unknown>) : {};

  const getSecondValueIfFirstIsNull = (k1: string, k2: string | number) => {
    const value = obj[k1];
    return value !== undefined && value !== null ? value : obj[k2];
  };

  const rawId = getSecondValueIfFirstIsNull('ProductId', 'productId');
  const rawPrice = getSecondValueIfFirstIsNull('ProductPrice', 'productPrice');
  const rawStock = getSecondValueIfFirstIsNull('Stock', 'stock');

  const productName = String(
    getSecondValueIfFirstIsNull('ProductName', 'productName') ?? ''
  ).trim();
  const productPrice = rawPrice ?? '0';
  const stock = Number(rawStock ?? 0);
  const productImage = String(
    getSecondValueIfFirstIsNull('ProductImage', 'productImage') ?? ''
  ).trim();
  const productDescription = String(
    getSecondValueIfFirstIsNull('ProductDescription', 'productDescription') ?? ''
  ).trim();

  const hasContent =
    productName !== '' ||
    Number(productPrice) !== 0 ||
    stock !== 0 ||
    productImage !== '' ||
    productDescription !== '';

  if (!hasContent) {
    return null;
  }

  return {
    productId: rawId !== undefined && rawId !== null ? Number(rawId) : undefined,
    productName,
    productPrice: Number(productPrice),
    stock,
    productImage,
    productDescription,
  };
};

export const normalizeUsers = (p: unknown): UserProps | null => {

   const obj = p && typeof p === 'object' ? (p as Record<string, unknown>) : {};

   const getSecondValueIfFirstIsNull = (k1: string, k2: string) => {
     const value = obj[k1];
     return  value !== undefined && value !== null ? value : obj[k2];
   };

   const rawId = getSecondValueIfFirstIsNull("UserId", "userId");
   const rawEmail = getSecondValueIfFirstIsNull("Email", "email");
   const rawPassword = getSecondValueIfFirstIsNull("Password", "password");
   const userName = String(rawId);
   const email = String(rawEmail);
   const password = String(rawPassword);

   const hasContent =
       userName !== "" ||
       email !== "" ||
       password !== "";

   if(!hasContent) { return null }

   return {
     userId: rawId !== undefined && rawId !== null ? rawId : undefined,
     userName,
     email,
     password
    }
};
