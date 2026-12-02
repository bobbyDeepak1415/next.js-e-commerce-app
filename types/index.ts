
export type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

export type CartItem = Product & {
  quantity: number;
};
....