import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

export const uploadDocument = async (
  vals_list: any[],
  selfie_list: any[],
): Promise<{ status: boolean; data: any }> => {
  try {
    const response = await Axios.post(`/api/upload-document`, {
      vals_list,
      selfie_list,
    }).then((res) => res.data);

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("KYC Document upload failed please try again later...", {
        position: "top-center",
      });
      return { status: false, data: null };
    }
  } catch (error) {
    toast.error("KYC Document upload failed please try again later...", {
      position: "top-center",
    });
    console.error("Error uploading document:", error);
    return { status: false, data: null };
  }
};
