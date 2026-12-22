/** What a creator card needs. Never includes email or phone. */
export type SellerSummary = {
  id: string;
  name: string;
  photo: string;
  productCount: number;
};
