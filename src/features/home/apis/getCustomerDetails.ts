import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

const getCustomerDetails = async (email: string) => {
  try {
    const response = await Axios.post(`/api/get-customer-details`, {
      email: email,
    }).then((res) => res.data);

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Customer detail fetch failed please try again later...", {
        position: "top-center",
      });
      return { status: false, data: null };
    }
  } catch (error) {
    console.error("Error generating customer:", error);
    toast.error("Customer detail fetch failed please try again later...", {
      position: "top-center",
    });
    return { status: false, data: null };
  }
};

export default getCustomerDetails;
