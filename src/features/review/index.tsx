"use client";

import Link from "next/link";
import Button from "@/src/components/Button";
import { useEffect, useState } from "react";
import { GoPencil } from "react-icons/go";
import { FiMinus, FiPlus } from "react-icons/fi";
import { LuUser } from "react-icons/lu";
import { CiMobile2 } from "react-icons/ci";
import { BsCurrencyDollar } from "react-icons/bs";
import getSimCard from "@/src/features/review/apis/getSimCard";

import { useSearchParams } from "next/navigation";
import { v4 as uuidv4 } from "uuid";

type CardProps = {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  link: string;
};

const InfoCard = ({ icon, title, children, link }: CardProps) => {
  return (
    <div className="border rounded-xl bg-white overflow-hidden border-[#DCDCDC]">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-gray-100 border-b border-[#DCDCDC]">
        <div className="flex items-center gap-3">
          <div className="bg-[#E6EEF1] text-[#2C6176] p-2 rounded-lg">
            {icon}
          </div>
          <h3 className="font-bold text-[14px] leading-[150%]">{title}</h3>
        </div>

        <Link href={link} className="hidden md:flex">
          <button className="flex items-center gap-1 text-[#2C6176] border border-[#DCDCDC] px-3 py-1 rounded-md bg-white font-normal text-[14px] leading-[100%] tracking-normal">
            <GoPencil size={12} />
            Edit
          </button>
        </Link>
        <Link href={link} className="flex md:hidden">
          <button className="flex items-center gap-1 text-[#2C6176] border border-[#DCDCDC]  p-1 rounded-md bg-white font-normal text-[14px] leading-[100%] tracking-normal">
            <GoPencil size={12} />
          </button>
        </Link>
      </div>

      {/* Content */}
      <div className="p-4 text-sm">{children}</div>
    </div>
  );
};

export default function Review() {
  const [loading, setLoading] = useState(true);
  const [simcard, setSimCard] = useState<any | null>(null);
  const [simcardVariant, setSimCardVariant] = useState({
    variant_id: 0,
    variant_name: "",
    variant_price: 0,
  });
  const [quantity, setQuantity] = useState(1);
  const pricePerSim = 0.1;

  const search = useSearchParams();
  const params = new URLSearchParams(search);
  const simType = `${search.get("simType")}`;

  const getSimCards = async () => {
    try {
      setLoading(true);
      const res = await getSimCard("94");
      if (res.status && Array.isArray(res?.data) && res?.data.length > 0) {
        setSimCard(res.data[0]);
        setSimCardVariant({
          variant_id: res.data[0].product_variant_id[0],
          variant_name: res.data[0].product_variant_id[1],
          variant_price: res.data[0].list_price,
        });
        params.set(
          "selectedproduct",
          JSON.stringify([
            {
              variant_id: res.data[0].product_variant_id[0],
              variant_name: res.data[0].product_variant_id[1],
              variant_price: res.data[0].list_price,
            },
          ]),
        );

        if (res.data[0].recurring_invoice) {
          params.set("planId", "1");
        }

        params.set("productName", res.data[0].product_variant_id[1]);

        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}?${params.toString()}`,
        );
      } else {
        setSimCard(null);
      }
    } catch (error) {
      console.error("Error fetching simcard:", error);
      setSimCard(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSimCards();
  }, []);

  const [submitLoader, setSubmitLoader] = useState<boolean>(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    try {
      setSubmitLoader(true);
      setError("");

      const uuid = uuidv4();
      const params = Object.fromEntries(search.entries());

      const response = await fetch("/api/payments/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId: uuid,
          amount:
            quantity *
            (simcardVariant?.variant_price
              ? simcardVariant?.variant_price
              : pricePerSim),
          customerId: Number(`${search.get("customerId")}`),
          failedReturnUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/payment-failed`,
          successReturnUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/verification`,
          ...params,
          quantity: quantity,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            data.rawResponse ||
            `Pay@ API failed with status ${response.status}`,
        );
      }

      if (!data.paymentUrl) {
        throw new Error("Payment URL not received");
      }

      window.location.href = data.paymentUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitLoader(false);
    }
  };

  const total =
    quantity *
    (simcardVariant?.variant_price
      ? simcardVariant?.variant_price
      : pricePerSim);

  return (
    <div className="px-2 pb-2 md:pb-10 md:px-10">
      {/* Heading */}
      <h1 className="font-exo font-bold text-[24px] leading-[120%] lg:text-[34px] tracking-normal">
        Review & Payment
      </h1>
      <p className="mt-2 font-exo font-normal lg:text-[14px] text-[12px] leading-[100%] tracking-normal text-[#2C6176] mb-6">
        Please confirm your details before proceeding to payment.
      </p>

      {/* Cards */}
      <div className="space-y-4">
        {/* Personal Details */}
        <InfoCard
          icon={<LuUser strokeWidth={2} size={20} />}
          title="Personal Details"
          link="/new-sim/details"
        >
          <div className="flex justify-between py-2 border-b border-[#DCDCDC]">
            <span className="text-[#2C6176]">Full Name</span>
            <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
              {` ${search.get("firstName")} ${search.get("lastName")}`}
            </span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-[#2C6176]">ID / Passport</span>
            <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
              {search.get("saId") || search.get("passport") || "Not provided"}
            </span>
          </div>
        </InfoCard>

        {/* SIM Details */}
        <InfoCard
          icon={<CiMobile2 strokeWidth={1} size={20} />}
          title="SIM Details"
          link="/"
        >
          {simType === "new" ? (
            <>
              {loading ? (
                <div className="flex border border-[#DCDCDC] rounded-lg w-fit overflow-hidden animate-pulse">
                  {/* Minus Button */}
                  <div className="p-3 bg-gray-100 flex items-center justify-center">
                    <div className="w-4 h-4 bg-gray-300 rounded" />
                  </div>

                  {/* Quantity */}
                  <div className="px-6 flex items-center justify-center">
                    <div className="w-6 h-5 bg-gray-300 rounded" />
                  </div>

                  {/* Plus Button */}
                  <div className="p-3 bg-gray-100 flex items-center justify-center">
                    <div className="w-4 h-4 bg-gray-300 rounded" />
                  </div>
                </div>
              ) : simcard ? (
                <>
                  <div className="flex justify-between py-2 border-b border-[#DCDCDC]">
                    <span className="text-[#2C6176]">
                      How many SIM cards do you need?
                    </span>
                    <div className="flex border border-[#DCDCDC] rounded-lg w-fit overflow-hidden">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        disabled={quantity <= 1}
                        className={`p-3 ${quantity <= 1 ? "bg-gray-50 text-gray-300 cursor-not-allowed" : "bg-gray-100"}`}
                      >
                        <FiMinus />
                      </button>

                      <span className="px-6 flex items-center">{quantity}</span>

                      <button
                        onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                        disabled={quantity >= 5}
                        className={`p-3 ${quantity >= 5 ? "bg-gray-50 text-gray-300 cursor-not-allowed" : "bg-gray-100"}`}
                      >
                        <FiPlus />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#2C6176]">details</span>
                    {loading ? (
                      <div className="mt-2 animate-pulse">
                        <div className="h-4 w-64 bg-gray-200 rounded" />
                      </div>
                    ) : simcard ? (
                      <div>
                        <p className="text-sm text-gray-500 mt-2">
                          Each SIM card – R{simcard?.list_price || pricePerSim}{" "}
                          (once-off)
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Min 1, Max 5 SIMs
                        </p>
                      </div>
                    ) : null}
                  </div>
                </>
              ) : null}
            </>
          ) : (
            <>
              <div className="flex justify-between py-2 border-b border-[#DCDCDC]">
                <span className="text-[#2C6176]">SIM Type</span>
                <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
                  Existing Dolphin SA SIM
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[#2C6176]">IMSI Number</span>
                <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
                  650000000000
                </span>
              </div>
            </>
          )}
        </InfoCard>
      </div>

      {/* Total */}
      <div className="mt-6 bg-[#E6EEF1] rounded-xl p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-lg text-[#2C6176]">
            <BsCurrencyDollar size={20} />
          </div>
          <div>
            <p className="font-bold text-[14px] md:text-[16px] leading-[150%] tracking-normal">
              Total Due Today
            </p>
            <p className="font-normal text-[12px] leading-[100%] tracking-normal text-[#6B7280]">
              First month · ZAR pricing · Shopify secure checkout
            </p>
          </div>
        </div>

        <div className="font-bold text-[18px] md:text-[20px] leading-[120%] text-[#2C6176]">
          R{total.toFixed(2)}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col lg:flex-row gap-4 mt-6">
        <Link href={`/new-sim/document?${params.toString()}`}>
          <Button variant="outline">Back</Button>
        </Link>
        <Button variant="filld" onClick={handlePayment} disabled={submitLoader}>
          Review & Pay &nbsp;
          {submitLoader ? (
            <div className="flex items-center justify-center w-fit h-fit rounded-full">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#C7DFE6] border-t-[#2F5D6C]"></div>
            </div>
          ) : (
            "→"
          )}
        </Button>
        {error && <div className="text-danger mt-3">{error}</div>}
      </div>
    </div>
  );
}
