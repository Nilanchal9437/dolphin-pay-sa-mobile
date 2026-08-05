import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

type DocumentType = {
  id: number;
  name: string;
};

const getBinary = async (
  customerId: number,
  folderId: number,
  kycDocumentName: string,
  selfiDocumentName: string,
  attachment_ids: number[],
): Promise<{
  status: boolean;
  data: DocumentType[];
}> => {
  try {
    const response = await Axios.post(`/api/get-binary-document`, {
      customerId,
      folderId,
      kycDocumentName,
      selfiDocumentName,
      attachment_ids,
    }).then((res) => res.data);

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Failed to fetch binary. Please try again later...", {
        position: "top-center",
      });
      return { status: false, data: [] };
    }
  } catch (error) {
    console.error("Error fetching binary:", error);
    toast.error("Failed to fetch binary. Please try again later.", {
      position: "top-center",
    });
    return { status: false, data: [] };
  }
};

export default getBinary;
