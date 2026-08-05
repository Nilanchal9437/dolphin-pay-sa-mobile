import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

type DocumentType = {
  id: number;
  name: string;
  active: boolean;
  documents_folder_id: [number, string];
};

const getKycProject = async (): Promise<{
  status: boolean;
  data: DocumentType[];
}> => {
  try {
    const response = await Axios.get(`/api/get-kyc-project`).then(
      (res) => res.data,
    );

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Failed to fetch kyc project. Please try again later...", {
        position: "top-center",
      });
      return { status: false, data: [] };
    }
  } catch (error) {
    console.error("Error fetching kyc project:", error);
    toast.error("Failed to fetch kyc project. Please try again later.", {
      position: "top-center",
    });
    return { status: false, data: [] };
  }
};

export default getKycProject;
