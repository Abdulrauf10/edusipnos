export interface Product {
  id: string | number;
  name: string;
  data: {
    color: string;
    'capacity GB': number;
  };
}

export interface ProductResponse {
  data: Product[];
}
