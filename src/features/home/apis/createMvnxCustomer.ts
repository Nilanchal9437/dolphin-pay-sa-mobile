import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";
import { mvnxSearchContactResponse, CustomerResponse } from "@/src/types";

const createMvnxCustomer = async (
  props: any,
): Promise<{
  status: boolean;
  data: null | mvnxSearchContactResponse["data"] | CustomerResponse;
}> => {
  try {
    const response: { data: mvnxSearchContactResponse["data"] | CustomerResponse } =
      await Axios.post(`/api/create-customer-mvnx`, props).then(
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

export default createMvnxCustomer;
