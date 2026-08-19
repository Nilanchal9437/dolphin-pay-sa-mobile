import Axios from "@/src/libs/axios/Axios";
import { Product } from "@/src/types";
import { toast } from "sonner";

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
      toast.error(
        "Unable to fetch sim card bundles please try again later...",
        {
          position: "top-center",
        },
      );
      return { status: false, data: null };
    }
  } catch (error) {
    toast.error("Unable to fetch sim card bundles please try again later...", {
      position: "top-center",
    });
    console.error("Error getting bundle products:", error);
    return { status: false, data: null };
  }
};
