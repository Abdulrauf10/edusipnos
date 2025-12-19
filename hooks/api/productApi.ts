import { ProductResponse } from '@/types/product';

export const getProducts = async (): Promise<ProductResponse> => {
  const response = await fetch('https://api.restful-api.dev/objects');

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  return response.json();
};
