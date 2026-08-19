"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { FaCheck } from "react-icons/fa";
import cn from "classnames";
import {
  getProductCategories,
  CategoryResponse,
} from "@/src/features/recharge/apis/getProductCategories";
import Button from "@/src/components/Button";
import Container from "@/src/components/Container";
import Link from "next/link";
import { subscribeBundles } from "@/src/features/bundle/apis/subscribeBundle";
import { BundleParams } from "@/src/types";

function BundleCardSkeleton() {
  return (
    <div className="relative border border-[#e5e7eb] bg-white rounded-xl p-5 animate-pulse mb-5">
      <div className="flex justify-between items-center gap-x-4">
        <div className="h-8 w-full bg-gray-200 rounded"></div>
        <div className="w-20 h-8 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
}

const SELECTED_BUNDLE_KEY = "dolphin_selected_bundle";

function Bundle({ route }: { route: string }) {
  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryOpen, setCategoryOpen] = useState({ name: "", id: "" });
  const [selected, setSelected] = useState("");
  const [price, setPrice] = useState<number | null>(null);
  const [submitLoader, setSubmitLoader] = useState<boolean>(false);
  const search = useSearchParams();
  const mainparams = new URLSearchParams(search);

  useEffect(() => {
    try {
      const savedBundle = sessionStorage.getItem(SELECTED_BUNDLE_KEY);
      if (!savedBundle) return;

      const parsedBundle = JSON.parse(savedBundle) as {
        productId?: string;
        price?: number;
      };

      if (parsedBundle.productId) {
        setSelected(parsedBundle.productId);
      }

      if (typeof parsedBundle.price === "number") {
        setPrice(parsedBundle.price);
      }
    } catch (error) {
      console.error("Error restoring selected bundle:", error);
    }
  }, []);

  const getCategories = async () => {
    try {
      setLoading(true);
      const res = await getProductCategories();
      if (res.status && Array.isArray(res?.data)) {
        setCategories(res.data as CategoryResponse[]);
      } else {
        setCategories([]);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  const subscribeSimcard = async () => {
    try {
      setSubmitLoader(true);

      const params: BundleParams = {
        email: search.get("email"),
        partner_id: search.get("partner_id"),
        serial_number_id: search.get("serial_number_id"),
        stock_lot_id: search.get("stock_lot_id"),
        delivery: search.get("delivery"),
        stock: search.get("stock"),
        simType: search.get("simType"),
        imsi: search.get("imsi"),
        registrationType: search.get("registrationType"),
        title: search.get("title"),
        firstName: search.get("firstName"),
        lastName: search.get("lastName"),
        nationality: search.get("nationality"),
        saId: search.get("saId"),
        phone: search.get("phone"),
        streetNumber: search.get("streetNumber"),
        streetName: search.get("streetName"),
        suburb: search.get("suburb"),
        city: search.get("city"),
        province: search.get("province"),
        postalCode: search.get("postalCode"),
        country: search.get("country"),
        customerId: search.get("customerId"),
        customerName: search.get("customerName"),
        customerEmail: search.get("customerEmail"),
        customerPhone: search.get("customerPhone"),
        product: search.get("product"),
        price: search.get("price"),
        productName: search.get("productName"),
        countryName: search.get("countryName"),
        stateName: search.get("stateName"),
      };

      const response = await subscribeBundles({
        streetNumber: params.streetNumber,
        streetName: params.streetName,
        suburb: params.suburb,
        city: params.city,
        province: params.stateName,
        postalCode: params.postalCode,
        country: params.countryName,
        productId: params.product,
        accountId: params.customerId,
        iccid: params.imsi,
      }); 

      if (response.status) {
        mainparams.set("iccid", response.data.detail.iccid);
        mainparams.set("lineType", response.data.detail.lineType);
        mainparams.set("msisdn", response.data.detail.msisdn);
        mainparams.set("msisdnDisplay", response.data.detail.msisdnDisplay);
        mainparams.set("msisdnType", response.data.detail.msisdnType);
        mainparams.set("networkId", response.data.detail.networkId);
        mainparams.set("order11Code", response.data.detail.order11Code);
        window.location.href = `/activate-sim/verification?${mainparams.toString()}`;
      }
    } finally {
      setSubmitLoader(false);
    }
  };

  const onSubmit = async () => {
    await subscribeSimcard();
  };

  return (
    <div className="px-6 pb-6 md:pb-10 md:px-10">
      <Container className="mt-6">
        <h1 className="font-exo font-bold text-[24px] leading-[120%] lg:text-[34px] tracking-normal">
          Select Your Starter Bundle
        </h1>
        <p className="mt-2 font-exo font-normal lg:text-[14px] text-[12px] leading-[100%] tracking-normal text-[#2C6176]">
          Choose the plan that suits your needs. All bundles include local calls
          and data.
        </p>
        <div className="space-y-3 mt-10">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <BundleCardSkeleton key={i} />
              ))
            : categories.map((main) => (
                <div
                  className={cn("border border-[#d1d5db] rounded-xl mb-4", {
                    "opacity-50": main.children.length === 0,
                  })}
                  key={main.id}
                >
                  <div className="flex justify-between items-center p-4">
                    <div>
                      <h2 className="font-semibold text-[#111827]">
                        {main.name}
                      </h2>
                    </div>
                    {main.children.length > 0 ? (
                      <button
                        onClick={() => {
                          if (categoryOpen.id === main.id.toString()) {
                            setCategoryOpen({ name: "", id: "" });
                          } else {
                            setCategoryOpen({
                              id: main.id.toString(),
                              name: main.name,
                            });
                          }
                        }}
                        className="px-4 py-2 border rounded-lg text-sm"
                      >
                        {main.id.toString() === categoryOpen.id
                          ? "Collapse"
                          : "Expand"}
                      </button>
                    ) : (
                      <span className="text-sm">Unavailable</span>
                    )}
                  </div>
                  {main.children.map(
                    (submain) =>
                      main.id.toString() === categoryOpen.id && (
                        <div className="gap-4 mx-4 mb-4 shadow-sm border-[0.01px] border-[#e3e3e3] rounded-xl">
                          <div className="relative p-4 cursor-pointer transition">
                            <span className="text-lg font-[900]">
                              {submain.name}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 p-4 md:grid-cols-2 gap-4 bg-[#f4f4f4] rounded-b-xl">
                            {submain.products.map((bundle) => {
                              const isProductSelected =
                                selected === bundle.id.toString();

                              return (
                                <div
                                  key={bundle.id}
                                  className={cn(
                                    `relative border rounded-xl p-5 cursor-pointer transition`,
                                    {
                                      "border-[#f59e0b] bg-[#fff7ed]":
                                        isProductSelected,
                                      "border-[#e5e7eb] bg-white":
                                        !isProductSelected,
                                    },
                                  )}
                                  onClick={() => {
                                    const selectedProductId =
                                      bundle.id.toString();
                                    const selectedPrice = bundle.price;

                                    setSelected(selectedProductId);
                                    setPrice(selectedPrice);
                                    sessionStorage.setItem(
                                      SELECTED_BUNDLE_KEY,
                                      JSON.stringify({
                                        productId: selectedProductId,
                                        price: selectedPrice,
                                        name: bundle?.name,
                                      }),
                                    );
                                    mainparams.set(
                                      "product",
                                      selectedProductId,
                                    );
                                    mainparams.set(
                                      "price",
                                      selectedPrice.toString(),
                                    );
                                    mainparams.set(
                                      "productName",
                                      `${bundle?.name}`,
                                    );
                                    window.history.replaceState(
                                      null,
                                      "",
                                      `${window.location.pathname}?${mainparams.toString()}`,
                                    );
                                  }}
                                >
                                  <div className="flex justify-between items-center mb-3">
                                    <h3 className="text-lg font-semibold">
                                      {bundle.name}
                                    </h3>
                                    <div className="w-5">
                                      <div
                                        className={cn(
                                          `w-5 h-5 rounded-full border flex items-center justify-center`,
                                          {
                                            "bg-[#f59e0b] border-[#f59e0b]":
                                              isProductSelected,
                                            "border-[#d1d5db]":
                                              !isProductSelected,
                                          },
                                        )}
                                      >
                                        {isProductSelected && (
                                          <FaCheck className="w-3 h-3 text-white" />
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  <p className="text-[#111827] font-medium mb-3">
                                    {isProductSelected
                                      ? price === 0 || price
                                        ? `$${price}/ mo`
                                        : "Select to see pricing"
                                      : "Select to see pricing"}
                                  </p>

                                  <hr className="mb-3" />
                                  {bundle?.description ? (
                                    <div
                                      className="text-[#111827] font-sm mb-3"
                                      dangerouslySetInnerHTML={{
                                        __html: bundle.description,
                                      }}
                                    />
                                  ) : null}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ),
                  )}
                </div>
              ))}
        </div>
        {/* Divider */}
        <div className="my-6 border-t border-gray-200" />

        <div className="flex flex-col lg:flex-row gap-4 mt-6">
          <Link href="/details">
            <Button variant="outline">Back</Button>
          </Link>
          <Button
            onClick={() => onSubmit()}
            variant="filld"
            disabled={submitLoader}
          >
            Continue →&nbsp;&nbsp;
            {submitLoader ? (
              <div className="flex items-center justify-center w-fit h-fit rounded-full">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#C7DFE6] border-t-[#2F5D6C]"></div>
              </div>
            ) : null}
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default Bundle;
