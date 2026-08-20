"use client";

import { FiInfo } from "react-icons/fi";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/src/components/Input";
import Button from "@/src/components/Button";
import getCustomerDetails from "@/src/features/simInfo/apis/getCustomerDetails";

const simInfoSchema = z
  .object({
    simType: z.enum(["new", "existing"]),

    imsi: z.string().optional(),

    email: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.simType === "existing") {
      // IMSI validation
      if (!data.imsi?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["imsi"],
          message: "Please enter your IMSI number.",
        });
      } else if (!/^\d{16}$/.test(data.imsi.trim())) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["imsi"],
          message: "IMSI must be exactly 16 digits.",
        });
      }

      // Email validation
      if (!data.email?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["email"],
          message: "Please enter your email address.",
        });
      } else if (!z.string().email().safeParse(data.email.trim()).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["email"],
          message: "Please enter a valid email address.",
        });
      }
    }
  });

type SimInfoFormData = z.infer<typeof simInfoSchema>;

// ------------------------------------
// Component
// ------------------------------------

export default function SimInfo() {
  const router = useRouter();

  const [simType, setSimType] = useState<"new" | "existing">("existing");
  const [isVerifying, setIsVerifying] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SimInfoFormData>({
    resolver: zodResolver(simInfoSchema),
    defaultValues: {
      simType: "existing",
      imsi: "",
      email: "",
    },
  });

  // ------------------------------------
  // Continue
  // ------------------------------------

  const handleContinue = async (data: SimInfoFormData) => {
    setIsVerifying(true);

    const { data: customer, status } = await getCustomerDetails(
      `${data?.email}`,
      `${data.imsi}`,
    );

    if (!status) {
      setIsVerifying(false);
      return;
    }

    if (customer && status) {
      const params = new URLSearchParams(customer);

      params.set("simType", "existing");
      params.set("imsi", data.imsi!.trim());
      params.set("email", data.email!.trim());

      router.push(`/activate-sim/details?${params.toString()}`);
    }

    setIsVerifying(false);
  };

  const handleSimTypeChange = (type: "new" | "existing") => {
    setSimType(type);
  };

  return (
    <div className="px-6 pb-6 md:pb-10 md:px-10">
      {/* Title */}
      <h1 className="text-lg md:text-xl font-bold mb-2 text-[#2F5D67]">
        How would you like to get started?
      </h1>

      {/* SIM Options */}
      <div className="mt-6 space-y-4">
        <SelectableCard
          selected={simType === "new"}
          onClick={() => handleSimTypeChange("new")}
          title="Order a new SIM (will be provided by Agent)"
          description="Request a new SIM as part of this sign-up"
        />

        <SelectableCard
          selected={simType === "existing"}
          onClick={() => handleSimTypeChange("existing")}
          title="I Already Have a Dolphin SA SIM"
          description="I received a SIM card from a Dolphin agent."
        />
      </div>

      {simType === "existing" ? (
        <form onSubmit={handleSubmit(handleContinue)}>
          {simType === "existing" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 md:gap-3">
                {/* IMSI */}
                <div className="mt-6">
                  <Input
                    label="IMSI Number"
                    placeholder="e.g. 655000000000000"
                    {...register("imsi")}
                  />

                  {errors.imsi ? (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.imsi.message}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-400 mt-1">
                      Enter the 16-digit IMSI printed on your SIM packaging.
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="mt-6">
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="Enter your email address"
                    {...register("email")}
                  />

                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Information */}
              <div className="mt-6 flex items-start gap-3 bg-yellow-50 border border-yellow-300 rounded-lg p-4 text-sm">
                <FiInfo
                  className="text-yellow-600 mt-1 hidden sm:block"
                  size={16}
                />

                <FiInfo
                  className="text-yellow-600 mt-1 sm:hidden block"
                  size={30}
                />

                <p>
                  The IMSI is a unique identifier for your SIM. It is printed on
                  the card or its packaging.
                </p>
              </div>
            </>
          )}

          {/* Buttons */}
          <div className="flex flex-col lg:flex-row gap-4 mt-6">
            <Button type="submit" variant="filld" disabled={isVerifying}>
              {isVerifying ? "Verifying..." : "Continue →"}
            </Button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col lg:flex-row gap-4 mt-6">
          <Button
            variant="filld"
            onClick={() => router.push("/new-sim/details?simType=new")}
          >
            {isVerifying ? "Verifying..." : "Continue →"}
          </Button>
        </div>
      )}
    </div>
  );
}

type SelectableCardProps = {
  selected: boolean;
  onClick: () => void;
  title: string;
  description: string;
};

function SelectableCard({
  selected,
  onClick,
  title,
  description,
}: SelectableCardProps) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer border rounded-xl p-4 flex items-start gap-3 ${
        selected ? "border-teal-700 bg-teal-50" : "border-gray-300 bg-white"
      }`}
    >
      {/* Radio */}
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
          selected ? "border-teal-700" : "border-gray-400"
        }`}
      >
        {selected && <div className="w-2.5 h-2.5 bg-teal-700 rounded-full" />}
      </div>

      {/* Content */}
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </div>
  );
}
