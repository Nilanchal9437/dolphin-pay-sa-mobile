import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

type DocumentType = {
  id: number;
  name: string;
};

const getFolder = async (
  customerId: number,
  customerName: string,
  projectId: number,
): Promise<{
  status: boolean;
  data: DocumentType[];
}> => {
  try {
    const response = await Axios.post(`/api/get-customer-folder`, {
      customerId,
      customerName,
      projectId,
    }).then((res) => res.data);

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Failed to fetch folder. Please try again later...", {
        position: "top-center",
      });
      return { status: false, data: [] };
    }
  } catch (error) {
    console.error("Error fetching folder:", error);
    toast.error("Failed to fetch folder. Please try again later.", {
      position: "top-center",
    });
    return { status: false, data: [] };
  }
};

export default getFolder;
