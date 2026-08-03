import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

const getSimCard = async (
  homeCategory: string,
): Promise<{ status: boolean; data: any[] | null }> => {
  try {
    const response = await Axios.post(`/api/get-mobile-product`, {
      homeCategory,
    }).then((res) => res.data);

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Failed to fetch SIM cards. Please try again later...", {
        position: "top-center",
      });
      return { status: false, data: null };
    }
  } catch (error) {
    console.error("Error fetching SIM cards:", error);
    toast.error("Failed to fetch SIM cards. Please try again later.", {
      position: "top-center",
    });
    return { status: false, data: null };
  }
};

export default getSimCard;
