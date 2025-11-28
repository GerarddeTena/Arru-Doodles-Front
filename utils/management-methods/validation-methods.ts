import { ProductProps } from '@interfaces/interfaces';
import { Record } from '@sinclair/typebox';

const normalizeData = (value: unknown): ProductProps | null => {
  const obj = value && typeof value == 'object' ? (value as Record<string, string | number>) : {};

  const getSecondIfFirstIsNull = (key1: string, key2: string | number) => {
    const keyOneValue = obj[key1];
    return keyOneValue !== undefined ? keyOneValue : obj[key2];
  };

  const rawId = getSecondIfFirstIsNull('productId', 'ProductId');
  const rawName = getSecondIfFirstIsNull('productName', 'ProductName');
  const rawDescription = getSecondIfFirstIsNull('productDescription', 'ProductDescription');
  const rawPrice = getSecondIfFirstIsNull('productPrice', 'ProductPrice');
  const rawImage = getSecondIfFirstIsNull('productImage', 'ProductImage');
  const rawStock = getSecondIfFirstIsNull('stock', 'Stock');

  const productPrice = String(rawPrice);
  const productName = String(rawName);
  const productDesc = String(rawDescription);
  const productImage = String(rawImage);
  const stock = String(rawStock);

  const hasContent =
    productName !== '' ||
    productPrice !== '0' ||
    Number(stock) !== 0 ||
    productImage !== '' ||
    productDesc !== '';
  if (!hasContent) {
    return null;
  }
  return {
    productId: rawId !== undefined && rawId !== null ? Number(rawId) : undefined,
    productName,
    productPrice: Number(productPrice),
    stock: Number(stock),
    productImage,
    productDescription: productDesc,
  };
};
export { normalizeData };