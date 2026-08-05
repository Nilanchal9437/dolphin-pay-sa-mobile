import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

const getState = async (
  countryId: number,
): Promise<{
  status: boolean;
  data: {
    id: number;
    name: string;
  }[];
}> => {
  try {
    const response = await Axios.post(`/api/get-state`, { countryId }).then(
      (res) => res.data,
    );

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Failed to fetch states. Please try again later...", {
        position: "top-center",
      });
      return { status: false, data: [] };
    }
  } catch (error) {
    console.error("Error fetching states:", error);
    toast.error("Failed to fetch states. Please try again later.", {
      position: "top-center",
    });
    return { status: false, data: [] };
  }
};

export default getState;
