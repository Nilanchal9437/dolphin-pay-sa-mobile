"use client";

import { useEffect, useState } from "react";
import { FaUser, FaBars } from "react-icons/fa";
import { FiInfo } from "react-icons/fi";
import Link from "next/link";
import Input from "@/src/components/Input";
import Button from "@/src/components/Button";
import { useSearchParams, redirect } from "next/navigation";
import * as z from "zod";
import { useForm, UseFormRegister } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import cn from "classnames";
import createCustomer from "@/src/features/home/apis/createCustomer";
import createMvnxCustomer from "@/src/features/home/apis/createMvnxCustomer";
import SelectCountry from "@/src/components/Country";
import SelectIndustry from "@/src/components/Industry";
import SelectState from "@/src/components/State";
import SelectCity from "@/src/components/City";
import { mvnxSearchContactResponse, CustomerResponse } from "@/src/types";
import getCustomerDetails from "@/src/features/home/apis/getCustomerDetails";
import updateCustomer from "@/src/features/home/apis/updateCustomer";
import ActivationFormSkeleton from "@/src/features/home/skeleton";

function validateSouthAfricanId(id: string): string | null {
  // Digits only
  if (!/^\d+$/.test(id)) {
    return "South African ID number must contain only digits.";
  }

  // Length
  if (id.length !== 13) {
    return "South African ID number must be exactly 13 digits.";
  }

  // ---------------- DOB ----------------
  const yy = Number(id.substring(0, 2));
  const mm = Number(id.substring(2, 4));
  const dd = Number(id.substring(4, 6));

  if (mm < 1 || mm > 12) {
    return "Month must be between 01 and 12.";
  }

  const currentYear = new Date().getFullYear() % 100;
  const fullYear = yy <= currentYear ? 2000 + yy : 1900 + yy;

  const dob = new Date(fullYear, mm - 1, dd);

  if (
    dob.getFullYear() !== fullYear ||
    dob.getMonth() !== mm - 1 ||
    dob.getDate() !== dd
  ) {
    return "Date of birth encoded in the ID number is invalid.";
  }

  if (dob > new Date()) {
    return "Date of birth cannot be in the future.";
  }

  // ---------------- Age ----------------
  const today = new Date();

  let age = today.getFullYear() - fullYear;

  const hasBirthdayPassed =
    today.getMonth() > dob.getMonth() ||
    (today.getMonth() === dob.getMonth() && today.getDate() >= dob.getDate());

  if (!hasBirthdayPassed) {
    age--;
  }

  if (age < 18) {
    return "Applicant must be at least 18 years old.";
  }

  // ---------------- Citizenship ----------------
  const citizenship = id[10];

  if (!["0", "1"].includes(citizenship)) {
    return "Invalid citizenship digit.";
  }

  // ---------------- 12th Digit ----------------
  const digit12 = id[11];

  if (!["8", "9"].includes(digit12)) {
    return "Expected value is usually 8 or 9.";
  }

  // ---------------- Luhn ----------------
  let sum = 0;
  let shouldDouble = false;

  for (let i = id.length - 1; i >= 0; i--) {
    let digit = Number(id[i]);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  if (sum % 10 !== 0) {
    return "Invalid South African ID number checksum.";
  }

  return null;
}

function isSouthAfricanId(id: string): boolean {
  return validateSouthAfricanId(id) === null;
}
export const schema = z
  .object({
    registrationType: z.enum(["personal", "company"]),

    title: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),

    nationality: z.enum(["sa", "non-sa"]),

    saId: z.string().optional(),
    passport: z.string().optional(),

    companyName: z.string().optional(),
    companyRegistration: z.string().optional(),
    industry: z.string().optional(),

    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address."),

    phone: z.string().min(10, "Phone number must be at least 10 digits."),

    streetNumber: z.string().min(1, "Street number is required."),

    streetName: z.string().min(1, "Street name is required."),

    suburb: z.string().min(1, "Suburb is required."),

    city: z.string().min(1, "City is required."),

    province: z.string().min(1, "Province is required."),

    postalCode: z.string().min(1, "Postal code is required."),

    country: z.string().min(1, "Country is required."),
  })
  .superRefine((data, ctx) => {
    // ---------------- PERSONAL ----------------
    if (data.registrationType === "personal") {
      if (!data.title?.trim()) {
        ctx.addIssue({
          path: ["title"],
          code: "custom",
          message: "Title is required.",
        });
      }

      if (!data.firstName?.trim()) {
        ctx.addIssue({
          path: ["firstName"],
          code: "custom",
          message: "First name is required.",
        });
      }

      if (!data.lastName?.trim()) {
        ctx.addIssue({
          path: ["lastName"],
          code: "custom",
          message: "Last name is required.",
        });
      }

      if (data.nationality === "sa") {
        if (!data.saId?.trim()) {
          ctx.addIssue({
            path: ["saId"],
            code: "custom",
            message: "South African ID number is required.",
          });
        } else {
          const error = validateSouthAfricanId(data.saId);

          if (error) {
            ctx.addIssue({
              path: ["saId"],
              code: "custom",
              message: error,
            });
          }
        }
      }

      if (data.nationality === "non-sa") {
        if (!data.passport?.trim()) {
          ctx.addIssue({
            path: ["passport"],
            code: "custom",
            message: "Passport number is required.",
          });
        }
      }
    }

    // ---------------- COMPANY ----------------
    else {
      if (!data.companyName?.trim()) {
        ctx.addIssue({
          path: ["companyName"],
          code: "custom",
          message: "Company name is required.",
        });
      }

      if (!data.companyRegistration?.trim()) {
        ctx.addIssue({
          path: ["companyRegistration"],
          code: "custom",
          message: "Company registration number is required.",
        });
      }

      if (!data.industry?.trim()) {
        ctx.addIssue({
          path: ["industry"],
          code: "custom",
          message: "Industry is required.",
        });
      }
    }
  });

type RegistrationType = "personal" | "company";

type FormValues = z.infer<typeof schema>;

type RegistrationCardProps = {
  value: RegistrationType;
  selected: RegistrationType;
  title: string;
  description?: string;
  register: UseFormRegister<FormValues>;
};

function RegistrationCard({
  value,
  selected,
  title,
  description,
  register,
}: RegistrationCardProps) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 w-full",
        {
          "border-[#2D6373] bg-[#EAF2F3]": selected === value,
          "border-gray-300 bg-white hover:border-[#2D6373]": selected !== value,
        },
      )}
    >
      <input
        type="radio"
        value={value}
        {...register("registrationType")}
        className="hidden"
      />

      <div
        className={cn(
          "mt-0.5 flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full border-[1.5px]",
          {
            "border-[#1B4653]": selected === value,
            "border-gray-400": selected !== value,
          },
        )}
      >
        {selected === value && (
          <div className="h-[9px] w-[9px] rounded-full bg-[#1B4653]" />
        )}
      </div>

      <div>
        <p
          className={cn("text-[15px] font-medium", {
            "text-[#1B4653]": selected === value,
            "text-gray-900": selected !== value,
          })}
        >
          {title}
        </p>

        {description && (
          <p className="text-[13px] text-[#5F5E5A]">{description}</p>
        )}
      </div>
    </label>
  );
}

const titles = ["Mr", "Mrs", "Ms", "Dr"];

const splitName = (fullName: string) => {
  const parts = fullName.trim().split(/\s+/);

  let title = "";

  const matchedTitle = titles.find(
    (item) => item.toLowerCase() === parts[0]?.toLowerCase(),
  );

  if (matchedTitle) {
    title = matchedTitle;
    parts.shift();
  }

  const firstName = parts.shift() || "";
  const lastName = parts.join(" ");

  return {
    title,
    firstName,
    lastName,
  };
};

export default function YourDetailsForm({ route }: { route: string }) {
  const [submitLoader, setSubmitLoader] = useState<boolean>(false);
  const search = useSearchParams();
  const simType = `${search.get("simType")}`;
  const params = new URLSearchParams(search);
  const [country, setCountry] = useState("");
  const [states, setState] = useState("");
  const [loading, setLoading] = useState(true);

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
    setValues,
  } = useForm<FormValues>({
    resolver: zodResolver(schema), // optional if using zod
    defaultValues: {
      registrationType: "personal",
    },
  });

  const registrationType = watch("registrationType");

  const generateCustomer = async (data: FormValues) => {
    try {
      setSubmitLoader(true);

      const response = await createCustomer(data);

      if (response.status) {
        // Add all form values
        Object.entries(data).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== "") {
            params.set(key, String(value));
          }
        });

        // Optionally add customer id from API
        if (response.data[0]?.id) {
          params.set("customerId", String(response.data[0].id));
        }

        params.set(
          "customerName",
          `${
            data.registrationType === "company"
              ? `${data.companyName}`
              : `${data.title} ${data.firstName} ${data.lastName}`
          }`,
        );
        params.set("registrationType", `${data.registrationType}`);
        params.set("customerEmail", `${data.email}`);
        params.set("customerPhone", `${data.phone}`);

        window.location.href = `/new-sim/document?${params.toString()}`;
      }
    } finally {
      setSubmitLoader(false);
    }
  };

  type ApiResponse =
    | null
    | CustomerResponse
    | mvnxSearchContactResponse["data"];

  const getAccountId = (data: ApiResponse): string | undefined => {
    if (!data) {
      return undefined;
    }

    if ("account" in data) {
      return data.account?.[0]?.id;
    }
   
  if (Array.isArray(data) && data.length > 0) {
    return data[0].relatedParty?.find(
      (party) =>
        party.referredType === "customer" &&
        (party.role === "OWNER" || party.role === "ACCOWNER"),
    )?.id;
  }
    return undefined;
  };

  const generateMvnxCustomer = async (data: FormValues) => {
    await updateCustomer(data);

    try {
      setSubmitLoader(true);

      const response = await createMvnxCustomer(data);

      if (response.status) {
        // Add all form values
        Object.entries(data).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== "") {
            params.set(key, String(value));
          }
        });

        const customerId = getAccountId(response.data);

        // Optionally add customer id from API
        if (customerId) {
          params.set("customerId", String(customerId));
          params.set(
            "customerName",
            `${data.title} ${data.firstName} ${data.lastName}`,
          );
          params.set("registrationType", `${data.registrationType}`);
          params.set("customerEmail", `${data.email}`);
          params.set("customerPhone", `${data.phone}`);
          params.set("countryName", `${country}`);
          params.set("stateName", `${states}`);
          window.location.href = `/activate-sim/bundle?${params.toString()}`;
        }
      }
    } finally {
      setSubmitLoader(false);
    }
  };

  const getCustomer = async (email: string) => {
    try {
      setLoading(true);

      const response = await getCustomerDetails(email);

      if (response.status) {
        const account = response.data[0];

        const result = splitName(account?.name);

        const [streetPart] = account.contact_address_complete.split(",");

        const match = streetPart.trim().match(/^(\S+)\s+(.+)$/);

        const streetNumber = match?.[1] || "";
        const streetName = match?.[2] || "";

        setCountry(account?.country_id[1] ? `${account?.country_id[1]}` : "");
        setState(account?.state_id[1] ? `${account?.state_id[1]}` : "");

        setValues({
          email: account?.email,
          title: result.title ?? undefined,
          firstName: result.firstName,
          lastName: result.lastName ?? undefined,
          country: account?.country_id[0]
            ? `${account?.country_id[0]}`
            : undefined,
          streetName: streetName ?? undefined,
          streetNumber: streetNumber ?? undefined,
          postalCode: account?.zip ?? undefined,
          city: account?.city ?? undefined,
          phone: account?.phone ?? undefined,
          suburb: account?.street2 ?? undefined,
          nationality:
            account.national_id_number === false
              ? "sa"
              : isSouthAfricanId(account.national_id_number)
                ? "sa"
                : "non-sa",
          saId:
            account.national_id_number === false
              ? undefined
              : isSouthAfricanId(account.national_id_number)
                ? account.national_id_number
                : undefined,
          passport:
            account.national_id_number === false
              ? undefined
              : isSouthAfricanId(account.national_id_number)
                ? undefined
                : account.national_id_number,
          province: account?.state_id[0]
            ? `${account?.state_id[0]}`
            : undefined,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (search.get("email") && route === "activate-sim") {
      getCustomer(`${search.get("email")}`);
    } else if (route === "activate-sim" && !search.get("email")) {
      redirect("/");
    }
  }, []);

  const onSubmit = async (data: FormValues) => {
    if (route === "activate-sim") {
      await generateMvnxCustomer(data);
    } else {
      await generateCustomer(data);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="px-6 pb-6 md:pb-10 md:px-10"
    >
      {route === "activate-sim" && loading ? (
        <ActivationFormSkeleton />
      ) : (
        <>
          {/* Heading */}
          <h2 className="font-bold text-[24px] md:text-[34px] leading-[120%] tracking-normal">
            {simType === "new" ? "Getting Started" : "Activate Your SIM"}
          </h2>
          <p className="font-normal text-[12px] md:text-[14px] leading-[100%] tracking-normal text-[#2C6176] mb-6 mt-2">
            {simType === "new"
              ? "Tell us a bit about yourself to begin your sign-up."
              : "Tell us about yourself to activate your SIM."}
          </p>
          {/* Name Fields */}
          {route === "activate-sim" ? (
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12">
                <RegistrationCard
                  value="personal"
                  selected={registrationType}
                  title="Personal"
                  description="Register as an individual"
                  register={register}
                />
              </div>
              <div className="col-span-12">
                {errors.registrationType && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.registrationType.message}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 lg:col-span-6">
                <RegistrationCard
                  value="personal"
                  selected={registrationType}
                  title="Personal"
                  description="Register as an individual"
                  register={register}
                />
              </div>
              <div className="col-span-12 lg:col-span-6">
                <RegistrationCard
                  value="company"
                  selected={registrationType}
                  title="Company"
                  description="Register as a business"
                  register={register}
                />
              </div>
              <div className="col-span-12">
                {errors.registrationType && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.registrationType.message}
                  </p>
                )}
              </div>
            </div>
          )}
          {registrationType === "company" && (
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 lg:col-span-6">
                <Input
                  label="Company Name"
                  {...register("companyName")}
                  error={errors.companyName?.message}
                />
              </div>
              <div className="col-span-12 lg:col-span-3">
                <Input
                  label="Company Registration Number"
                  {...register("companyRegistration")}
                  error={errors.companyRegistration?.message}
                />
              </div>
              <div className="col-span-12 lg:col-span-3">
                <label className="block text-sm font-medium mb-1">
                  Industry Type <span className="text-red-500">*</span>
                </label>
                <SelectIndustry {...register("industry")} className="mb-4" />
                {errors.industry && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.industry.message}
                  </p>
                )}
              </div>
            </div>
          )}
          {registrationType === "personal" && (
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-2 lg:col-span-1">
                <label className="block text-sm font-medium mb-1">
                  Title <span className="text-red-500">*</span>
                </label>
                <select
                  {...register("title")}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="">Select &nbsp;</option>
                  <option value="Mr">Mr</option>
                  <option value="Mrs">Mrs</option>
                  <option value="Ms">Ms</option>
                  <option value="Dr">Dr</option>
                </select>
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.title.message}
                  </p>
                )}
              </div>
              <div className="col-span-10 lg:col-span-5">
                <Input
                  type="text"
                  label="First Name"
                  {...register("firstName")}
                  error={errors.firstName?.message}
                />
              </div>
              <div className="col-span-12 lg:col-span-6">
                <Input
                  type="text"
                  label="Last Name"
                  {...register("lastName")}
                  error={errors.lastName?.message}
                />
              </div>
              <div className="col-span-12">
                <label className="text-[14px] leading-[150%] tracking-normal">
                  ID Type *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                  {/* SA Citizen */}
                  <button
                    onClick={() => setValue("nationality", "sa")}
                    className={`flex items-center justify-center gap-2 p-3 rounded-lg border ${
                      watch("nationality") === "sa"
                        ? "bg-[#2C6176] text-white border-[#2C6176]"
                        : "bg-white text-gray-600"
                    }`}
                  >
                    <FaUser />
                    South African Citizen
                  </button>

                  {/* Non SA */}
                  <button
                    onClick={() => setValue("nationality", "non-sa")}
                    className={`flex items-center justify-center gap-2 p-3 rounded-lg border ${
                      watch("nationality") === "non-sa"
                        ? "bg-[#2C6176] text-white border-[#2C6176]"
                        : "bg-white text-gray-600"
                    }`}
                  >
                    <FaBars />
                    Non-South African
                  </button>
                </div>
                {errors.nationality && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.nationality.message}
                  </p>
                )}
              </div>
              <div className="col-span-12 mb-4">
                {watch("nationality") === "sa" ? (
                  <Input
                    type="text"
                    label="SA ID Number"
                    {...register("saId")}
                    maxLength={13}
                    error={errors.saId?.message}
                  />
                ) : watch("nationality") === "non-sa" ? (
                  <Input
                    type="text"
                    label="Passport Number"
                    {...register("passport")}
                    error={errors.passport?.message}
                  />
                ) : null}
              </div>
            </div>
          )}
          <div className="grid grid-cols-12 gap-4 pb-2">
            <div className="col-span-12 lg:col-span-6">
              <Input
                type="email"
                label="Email Address"
                {...register("email")}
                error={errors.email?.message}
              />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <Input
                type="tel"
                label="Phone Number"
                {...register("phone")}
                error={errors.phone?.message}
              />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <label className="block text-sm font-medium mb-1">
                Country <span className="text-red-500">*</span>
              </label>
              <SelectCountry
                {...register("country")}
                value={watch("country")}
                setFieldValue={(event) => setCountry(event)}
              />
              {errors.country && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.country.message}
                </p>
              )}
            </div>
            <div className="col-span-12 lg:col-span-6">
              <label className="block text-sm font-medium mb-1">
                State / Province <span className="text-red-500">*</span>
              </label>
              <SelectState
                {...register("province")}
                value={watch("province")}
                countryId={parseInt(watch("country") || "")}
                setFieldValue={(event) => setState(event)}
              />
              {errors.province && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.province.message}
                </p>
              )}
            </div>
            <div className="col-span-12 lg:col-span-6">
              <label className="block text-sm font-medium mb-1">
                City <span className="text-red-500">*</span>
              </label>
              <SelectCity
                country={country}
                state={states}
                register={register("city")}
                value={watch("city")}
                placeholder="Select City"
              />
              {errors.city && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.city.message}
                </p>
              )}
            </div>
            <div className="col-span-12 lg:col-span-6">
              <Input
                type="text"
                label="Street Number"
                {...register("streetNumber")}
                error={errors.streetNumber?.message}
              />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <Input
                type="text"
                label="Street Name"
                {...register("streetName")}
                error={errors.streetName?.message}
              />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <Input
                type="text"
                label="Suburb"
                {...register("suburb")}
                error={errors.suburb?.message}
              />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <Input
                type="text"
                label="Postal Code"
                {...register("postalCode")}
                error={errors.postalCode?.message}
              />
            </div>
          </div>
          {/* Info Box */}
          <div className="mt-4 p-4 rounded-lg border border-yellow-300 bg-yellow-50 text-sm text-gray-700 flex items-start gap-2">
            <FiInfo
              className="text-yellow-600 mt-1 hidden sm:block"
              size={16}
            />
            <FiInfo
              className="text-yellow-600 mt-1 sm:hidden block"
              size={30}
            />
            <p>
              Identity verification is required under South African RICA
              regulations for SIM registration.
            </p>
          </div>
          {/* Button */}
          <div className="flex flex-col-reverse lg:flex-row gap-4 mt-6">
            <Link href="/">
              <Button variant="outline">Back</Button>
            </Link>
            <Button type="submit" variant="filld" disabled={submitLoader}>
              Continue →&nbsp;&nbsp;
              {submitLoader ? (
                <div className="flex items-center justify-center w-fit h-fit rounded-full">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#C7DFE6] border-t-[#2F5D6C]"></div>
                </div>
              ) : null}
            </Button>
          </div>
        </>
      )}
    </form>
  );
}
