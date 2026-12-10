export type Money = {
  amount: string;
  currencyCode: string;
};

export type ShopImage = {
  id: string;
  url: string;
  width: number;
  height: number;
  altText?: string | null;
};
