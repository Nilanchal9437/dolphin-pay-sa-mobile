"use client";

import { useSearchParams } from "next/navigation";
import { FaCheck } from "react-icons/fa";
import { FiClock } from "react-icons/fi";
import updateSimcardStockLot from "@/src/features/verification/apis/updateStockLot";
import { useEffect, useState } from "react";
import cn from "classnames";
import generateSaleOrder from "@/src/features/review/apis/salesOrderGeneration";

export default function Verification({ route }: { route: string }) {
  const search = useSearchParams();
  const params = new URLSearchParams(search);
  const mainparams = new URLSearchParams(search);
  const [submitLoader, setSubmitLoader] = useState<boolean>(false);

  const update = async () => {
    await updateSimcardStockLot({
      stock_lot_id: mainparams.get("stock_lot_id"),
      simcardNumber: mainparams.get("msisdn"),
    });
  };

  const getSelectedBundle = () => {
    try {
      const savedBundle = sessionStorage.getItem("dolphin_selected_bundle");
      if (!savedBundle) return null;
      return JSON.parse(savedBundle);
    } catch (error) {
      console.error("Error reading selected bundle:", error);
      return null;
    }
  };

  const submit = async () => {
    const selectedBundle = getSelectedBundle();

    if (!selectedBundle?.productId) {
      setSubmitLoader(false);
      return;
    }

    setSubmitLoader(true);

    const orderLines: any[] = [];

    if (search.get("selectedproduct")) {
      const product = JSON.parse(`${search.get("selectedproduct")}`);
      const finalProduct = product ? product : [];

      finalProduct.map((item: any) =>
        orderLines.push([
          0,
          0,
          {
            product_id: Number(`${item.variant_id}`),
            product_uom_qty: Number(`${search.get("quantity")}`),
            price_unit: Number(`${item.variant_price}`),
            name: `${item.variant_name}`,
          },
        ]),
      );
    }

    const planId = search.get("planId")
      ? Number(`${search.get("planId")}`)
      : undefined;

    let body = {};

    if (planId) {
      body = {
        companyId: 2,
        partnerId: Number(`${search.get("customerId")}`),
        partnerInvoiceId: Number(`${search.get("customerId")}`),
        partnerShippingId: Number(`${search.get("customerId")}`),
        order_line: orderLines,
        plan_id: 1,
      };
    } else {
      body = {
        companyId: 2,
        partnerId: Number(`${search.get("customerId")}`),
        partnerInvoiceId: Number(`${search.get("customerId")}`),
        partnerShippingId: Number(`${search.get("customerId")}`),
        order_line: orderLines,
      };
    }

    const orderResponse = await generateSaleOrder(body as any);

    if (orderResponse.status && orderResponse.data) {
      params.set("salesOderId", `${orderResponse.data[0]}`);
      params.set("orderType", `south-africa-new-simcard`);
      if (route === "activate-sim") {
        update();
      }
      setSubmitLoader(false);
    }
  };

  useEffect(() => {
    submit();
  }, []);

  return (
    <div className="py-12 px-6 text-center">
      {/* Success Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 flex items-center justify-center rounded-full bg-green-600">
          <FaCheck className="text-white text-3xl" />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-3">
        {route === "activate-sim"
          ? "Sim Activation in Progress"
          : "Documents Received"}
      </h2>

      {/* Description */}
      <p
        className={cn(
          "text-gray-600 text-sm max-w-xl mx-auto leading-relaxed",
          {
            "mb-2": route === "activate-sim",
            "mb-6": route !== "activate-sim",
          },
        )}
      >
        {route === "activate-sim"
          ? "We will activate your SIM within 20 minutes."
          : "Your verification documents have been submitted successfully. We will review them and notify you by email once your SIM is activated."}
      </p>

      {route === "activate-sim" ? (
        <p className="text-gray-600 text-sm max-w-xl mx-auto leading-relaxed mb-6">
          Your phone number:-{" "}
          <span className="font-bold">{mainparams.get("msisdn")}</span>
        </p>
      ) : null}

      {/* Status Box */}
      <div className="inline-flex items-center gap-3 bg-[#fff7ed] border border-orange-400 text-gray-700 px-5 py-3 rounded-lg">
        <FiClock className="text-orange-500 text-lg" />
        <span className="text-sm">
          {route === "activate-sim"
            ? "Simcard activation in progress – usually takes 15–20 minutes"
            : "Verification in Progress – usually 24–48 hours"}
        </span>
      </div>
    </div>
  );
}
