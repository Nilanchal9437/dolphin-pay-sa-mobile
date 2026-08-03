import Axios from "@/src/libs/axios/Axios";
import { toast } from "sonner";

const generateSaleOrder = async ({
  companyId,
  partnerId,
  partnerInvoiceId,
  partnerShippingId,
  order_line,
  tag_ids,
  plan_id,
}: {
  companyId: number;
  partnerId: number;
  partnerInvoiceId: number;
  partnerShippingId: number;
  order_line: any[];
  tag_ids: number[];
  plan_id?: number;
}) => {
  try {
    const response = await Axios.post(`/api/generate-sales-order`, {
      companyId,
      partnerId,
      partnerInvoiceId,
      partnerShippingId,
      order_line,
      tag_ids,
      plan_id,
    }).then((res) => res.data);

    if (response) {
      return { status: true, data: response.data };
    } else {
      toast.error("Failed to generate sales order. Please try again later...", {
        position: "top-center",
      });
      return { status: false, data: null };
    }
  } catch (error) {
    console.error("Error generating sales order:", error);
    toast.error("Failed to generate sales order. Please try again later.", {
      position: "top-center",
    });
    return { status: false, data: null };
  }
};

export default generateSaleOrder;
