import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

export const subscribeBundles = async (
  data: any,
): Promise<{
  status: boolean;
  data: any;
}> => {
  try {
    const response = await Axios.post(`/api/subscribe-bundle`, data).then(
      (res) => res.data,
    );

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Unable to subscribe bundle please try again later...", {
        position: "top-center",
      });
      return { status: false, data: null };
    }
  } catch (error: any) {
    toast.error("Unable to subscribe bundle please try again later...", {
      position: "top-center",
    });
    console.error("Error subscribe simcard bundle:", error?.response?.data);
    if( error?.response?.data?.data?.detail) {
      return { status: true, data:  error?.response?.data?.data };
    } 
    return { status: false, data:  error?.response?.data?.data };
  }
};
