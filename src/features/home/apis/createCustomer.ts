import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

const createCustomer = async (props: any) => {
  try {
    const response = await Axios.post(`/api/create-customer`, props).then(
      (res) => res.data,
    );

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Contact update failed please try again later...", {
        position: "top-center",
      });
      return { status: false, data: null };
    }
  } catch (error) {
    console.error("Error generating customer:", error);
    toast.error("Contact update failed please try again later...", {
      position: "top-center",
    });
    return { status: false, data: null };
  }
};

export default createCustomer;
