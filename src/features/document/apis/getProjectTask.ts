import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

type DocumentType = {
  id: number;
  name: string;
};

const getProjectTask = async (
  customerId: number,
  customerName: string,
  projectId: number,
  folderId: number
): Promise<{
  status: boolean;
  data: DocumentType[];
}> => {
  try {
    const response = await Axios.post(`/api/get-project-task`, {
      customerId,
      customerName,
      projectId,
      folderId
    }).then((res) => res.data);

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Failed to fetch kyc task verification. Please try again later...", {
        position: "top-center",
      });
      return { status: false, data: [] };
    }
  } catch (error) {
    console.error("Error fetching kyc task verification:", error);
    toast.error("Failed to fetch kyc task verification. Please try again later.", {
      position: "top-center",
    });
    return { status: false, data: [] };
  }
};

export default getProjectTask;
