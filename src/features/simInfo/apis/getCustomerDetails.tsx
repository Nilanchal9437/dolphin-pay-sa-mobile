import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

const getCustomerDetails = async (
  email: string,
  imsi: string,
): Promise<{
  status: boolean;
  data: any;
}> => {
  try {
    const response = await Axios.post(`/api/get-customer-stock-details`, {
      email,
      imsi,
    }).then((res) => res.data);

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error(
        "We couldn't verify those details. Please check your serial number and email and try again.",
        {
          position: "top-center",
        },
      );
      return { status: false, data: [] };
    }
  } catch (error) {
    console.error("Error fetching fetch customer details:", error);
    toast.error(
      "We couldn't verify those details. Please check your serial number and email and try again.",
      {
        position: "top-center",
      },
    );
    return { status: false, data: [] };
  }
};

export default getCustomerDetails;
