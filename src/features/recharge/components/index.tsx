"use client";

import { useState, Suspense } from "react";
import { FaWifi, FaPhoneAlt } from "react-icons/fa";
import { BsCalendar } from "react-icons/bs";
import { MdBolt } from "react-icons/md";
import { BsCurrencyDollar } from "react-icons/bs";
import { CiGift, CiWifiOn } from "react-icons/ci";
import { GoHome } from "react-icons/go";
import { RiCoupon2Line } from "react-icons/ri";
import Container from "@/src/components/Container";
import Bundle from "@/src/features/recharge/components/bundle";

export default function TopUpPage() {
  const [mode, setMode] = useState("bundle");
  const [amount, setAmount] = useState(100);
  const [bundle, setBundle] = useState("plus");
  const [payment, setPayment] = useState("eft");

  const bundles = [
    {
      id: "lite",
      name: "Stay Connected Lite",
      data: "500MB Data",
      voice: "30 min Voice",
      duration: "30 Days",
      price: 99,
    },
    {
      id: "plus",
      name: "Stay Connected Plus",
      data: "2GB Data",
      voice: "60 min Voice",
      duration: "30 Days",
      price: 199,
    },
    {
      id: "max",
      name: "Stay Connected Max",
      data: "5GB Data",
      voice: "Unlimited Voice",
      duration: "30 Days",
      price: 349,
    },
  ];

  const amounts = [20, 50, 100, 200, 500];

  const total =
    mode === "airtime" ? amount : bundles.find((b) => b.id === bundle)?.price;

  return (
    <Suspense>
      <div className="bg-gray-100">
        <div className="max-w-4xl mx-auto py-10">
          {/* Header */}
          <div className="text-center mb-6">
            <p className="text-[11px] tracking-[2px] text-[#F5A623] font-semibold">
              DOLPHIN MOBILE SA
            </p>
            <h1 className="text-[26px] font-bold text-[#1F2937]">
              Top Up Your Dolphin SA Number
            </h1>
            <p className="text-sm text-gray-500">
              Quick and secure airtime or bundle purchase.
            </p>
          </div>

          {/* Toggle */}
          <div className="flex bg-white border rounded-xl p-1 mb-6 max-w-lg mx-auto">
            <button
              onClick={() => setMode("airtime")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm ${mode === "airtime" ? "bg-[#2F5D62] text-white" : "text-gray-500"}`}
            >
              <span>$</span> Get Airtime
            </button>
            <button
              onClick={() => setMode("bundle")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm ${mode === "bundle" ? "bg-[#2F5D62] text-white" : "text-gray-500"}`}
            >
              <MdBolt /> Buy Bundle
            </button>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl border p-5 space-y-6">
            {/* Step 1 */}
            <SectionTitle step="1" title="MOBILE NUMBER" />
            <div>
              <label className="font-bold text-[14px] leading-[100%] tracking-normal text-gray-800">
                Dolphin SA Number
              </label>
              <input
                placeholder="+263 7X XXX XXXX"
                className="w-full border border-[#DCDCDC] rounded-lg px-4 py-3 text-sm focus:outline-none"
              />
              <p className="text-xs text-gray-400 mt-2">
                Enter number without country code. e.g 77 123 4567
              </p>
            </div>

            <Divider />

            {/* Step 2 */}
            {mode === "airtime" ? (
              <div>
                <SectionTitle step="2" title="SELECT AMOUNT" />
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-3">
                  {amounts.map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setAmount(amt)}
                      className={`py-2 rounded-lg border text-sm ${amount === amt ? "border-[#F5A623] bg-[#FFF7E8]" : "border-[#DCDCDC]"}`}
                    >
                      R{amt}
                    </button>
                  ))}
                </div>
                <label className="font-bold text-[14px] leading-[100%] tracking-normal text-gray-800">
                  Custom Amount (ZAR)
                </label>
                <div className="flex items-center border border-[#DCDCDC]  rounded-lg px-3 py-2 mt-1">
                  <span className="mr-2">R</span>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-full outline-none text-sm"
                  />
                </div>
              </div>
            ) : (
              <Bundle />
            )}

            <Divider />

            {/* Step 3 */}
            <div>
              <SectionTitle step="3" title="CHOOSE PAYMENT METHOD" />
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "card", label: "Card", icon: <CiWifiOn size={24} /> },
                  { id: "eft", label: "EFT", icon: <GoHome size={24} /> },
                  {
                    id: "voucher",
                    label: "OTT Voucher",
                    icon: <RiCoupon2Line size={24} />,
                  },
                ].map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setPayment(p.id)}
                    className={`relative p-4 rounded-xl border text-center cursor-pointer ${
                      payment === p.id
                        ? "border-[#F5A623] bg-[#FFF7E8]"
                        : "border-[#DCDCDC]"
                    }`}
                  >
                    {/* Top Right Tick */}
                    {payment === p.id && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#F5A623] flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-3 h-3 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    )}

                    {/* Icon */}
                    <div className="text-2xl mb-2 mx-auto w-fit p-2">
                      {p.icon}
                    </div>

                    {/* Label */}
                    <p className="text-sm">{p.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <Divider />

            {/* Step 4 */}
            <div>
              <SectionTitle step="4" title="REVIEW & PAY" />
              <div className="border border-[#DCDCDC] rounded-md text-sm bg-[#F5F7F9] mt-4">
                <div className="flex justify-between px-4 py-2 border-b border-[#DCDCDC]">
                  <span>Number</span>
                  <span>+26300000000</span>
                </div>
                <div className="flex justify-between px-4 py-2 border-b border-[#DCDCDC]">
                  <span>Amount</span>
                  <span>R{total}</span>
                </div>
                <div className="flex justify-between px-4 py-2">
                  <span>Payment</span>
                  <span className="capitalize">{payment}</span>
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="bg-[#EAF3F5] rounded-xl px-4 py-3 flex justify-between items-center">
              <div className="flex  items-center gap-3">
                <div className="bg-white p-2 rounded-md">
                  <BsCurrencyDollar />
                </div>
                <p className="font-exo font-bold text-[16px] leading-[150%] tracking-[0%]">
                  Total Due Today
                </p>
              </div>

              <p className="font-exo font-bold text-[20px] leading-[120%] tracking-[0%] text-[#2C6176]">
                R{total}
              </p>
            </div>

            {/* Button */}
            <button className="w-full bg-[#2F5D62] text-white py-3 rounded-xl text-sm font-medium">
              Proceed to Payment →
            </button>
          </div>

          {/* Footer */}
          <div className="mt-4 flex justify-between items-center bg-white border rounded-xl p-4">
            <div>
              <p className="font-exo font-bold text-[16px] leading-[120%] tracking-[0%]">
                Need to gift airtime back home?
              </p>
              <p className="text-xs text-gray-500">
                Send airtime directly to Zimbabwe numbers — instantly.
              </p>
            </div>
            <button className="flex gap-2 items-center border border-[#F5A623] bg-[#FFF6E2] text-[#F5A623] px-4 py-2 rounded-lg text-sm">
              <CiGift size={20} strokeWidth={0.6} /> Gift Airtime to Zimbabwe
            </button>
          </div>
        </div>
      </div>
    </Suspense>
  );
}

function SectionTitle({ step, title, optional }: any) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div className="w-6 h-6 bg-teal-700 text-white rounded-full flex items-center justify-center text-xs">
        {step}
      </div>
      <p className="text-xs uppercase tracking-widest text-gray-500">
        {title} {optional && "(Optional)"}
      </p>
    </div>
  );
}

function Divider() {
  return <div className="my-6 border-t border-[#DCDCDC]" />;
}
