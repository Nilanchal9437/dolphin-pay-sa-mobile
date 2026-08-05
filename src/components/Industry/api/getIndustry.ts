import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

const getIndustry = async (): Promise<{
  status: boolean;
  data: {
    id: number;
    name: string;
  }[];
}> => {
  try {
    const response = await Axios.get(`/api/get-industry-list`).then(
      (res) => res.data,
    );

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Failed to fetch industry. Please try again later...", {
        position: "top-center",
      });
      return { status: false, data: [] };
    }
  } catch (error) {
    console.error("Error fetching industry:", error);
    toast.error("Failed to fetch industry. Please try again later.", {
      position: "top-center",
    });
    return { status: false, data: [] };
  }
};

export default getIndustry;
