import Axios from "@/src/libs/axios/Axios";
import { Product } from "@/src/types";

export interface CategoryResponse {
  id: string;
  name: string;
  displayOrder: number;
  children: CategoryResponse[];
  productCount: number;
  hasProducts: boolean;
  products: Product[];
}

export const getProductCategories = async (): Promise<{
  status: boolean;
  data: CategoryResponse[] | null;
}> => {
  try {
    const response = await Axios.get(`/api/get-bundles`).then(
      (res) => res.data,
    );

    if (response) {
      return { status: true, data: response.data };
    } else {
      return { status: false, data: null };
    }
  } catch (error) {
    console.error("Error getting bundle products:", error);
    return { status: false, data: null };
  }
};
