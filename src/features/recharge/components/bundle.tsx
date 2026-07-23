import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FaWifi, FaPhoneAlt } from "react-icons/fa";
import { BsCalendar } from "react-icons/bs";
import { MdBolt } from "react-icons/md";
import { BsCurrencyDollar } from "react-icons/bs";
import { CiGift, CiWifiOn } from "react-icons/ci";
import { GoHome } from "react-icons/go";
import { FaCheck } from "react-icons/fa";
import cn from "classnames";
import {
  getProductCategories,
  CategoryResponse,
} from "@/src/features/recharge/apis/getProductCategories";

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

function Bundle() {
  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryOpen, setCategoryOpen] = useState({ name: "", id: "" });
  const [selected, setSelected] = useState("");
  const [price, setPrice] = useState<number | null>(null);

  const search = useSearchParams();
  const router = useRouter();
  const params = new URLSearchParams(search);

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

  return (
    <div>
      <SectionTitle step="2" title="CHOOSE BUNDLE" />
      <div className="space-y-3">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <BundleCardSkeleton key={i} />
            ))
          : categories.map((main) =>
              main.children.map((submain) =>
                submain.children.map((category) => (
                  <div
                    className={cn("border border-[#d1d5db] rounded-xl mb-4", {
                      "opacity-50": category.children.length === 0,
                    })}
                    key={category.id}
                  >
                    <div className="flex justify-between items-center p-4">
                      <div>
                        <h2 className="font-semibold text-[#111827]">
                          {category.name}
                        </h2>
                        {/* {category.name.toLocaleLowerCase() === "fiber" ? (
                      <p className="text-sm text-[#6b7280]">
                        Stable wired connectivity
                      </p>
                    ) : category.name.toLocaleLowerCase() === "lte" ? (
                      <p className="text-sm text-[#6b7280]">
                        Stay seamlessly connected
                      </p>
                    ) : (
                      <p className="text-sm text-[#6b7280]">
                        Available at your address
                      </p>
                    )} */}
                      </div>
                      {category.children.length > 0 ? (
                        <button
                          onClick={() => {
                            if (categoryOpen.id === category.id.toString()) {
                              setCategoryOpen({ name: "", id: "" });
                            } else {
                              setCategoryOpen({
                                id: category.id.toString(),
                                name: category.name,
                              });
                              //   params.set(
                              //     "childCategory",
                              //     category.id.toString(),
                              //   );
                              //   params.set("childCategoryName", category.name);
                              //   params.delete("product");
                              //   params.delete("price");
                              //   params.delete("attribute");
                              //   params.delete("productName");
                              //   const product = category.products[0];
                              //   setSelected(`${product?.product_variant_id[0]}`);
                              //   setPrice(parseInt(`${product?.list_price}`));
                              //   if (product.recurring_invoice) {
                              //     params.set("planId", "1");
                              //   }
                              //   params.set(
                              //     "product",
                              //     `${product?.product_variant_id[0]}`,
                              //   );
                              //   params.set(
                              //     "productName",
                              //     `${product?.product_variant_id[1]}`,
                              //   );
                              //   params.set("price", `${product?.list_price}`);
                              //   if (product?.attributes?.length) {
                              //     const attribute = product?.attributes.map(
                              //       (item) => item.values[0].id,
                              //     );
                              //     const variant = product?.attributes.map(
                              //       (item) => ({
                              //         variant_id: item.values[0].variant_id,
                              //         variant_name: item.values[0].variant_name,
                              //       }),
                              //     );

                              //     setSelectedVariant(variant);
                              //     setSelectedAttribute(attribute);
                              //     params.set(
                              //       "attribute",
                              //       JSON.stringify([...attribute]),
                              //     );
                              //     params.set(
                              //       "variant",
                              //       JSON.stringify([...variant]),
                              //     );
                              //   } else {
                              //     setSelectedVariant([]);
                              //     setSelectedAttribute([]);
                              //     params.delete("attribute");
                              //     params.delete("variant");
                              //   }
                              //   window.history.replaceState(
                              //     null,
                              //     "",
                              //     `${window.location.pathname}?${params.toString()}`,
                              //   );
                            }
                          }}
                          className="px-4 py-2 border rounded-lg text-sm"
                        >
                          {category.id.toString() === categoryOpen.id
                            ? "Collapse"
                            : "Expand"}
                        </button>
                      ) : (
                        <span className="text-sm">Unavailable</span>
                      )}
                    </div>

                    {category.id.toString() === categoryOpen.id &&
                      category.children.map((plan) => (
                        <div className="gap-4 mx-4 mb-4 shadow-sm border-[0.01px] border-[#e3e3e3] rounded-xl">
                          <div className="relative p-4 cursor-pointer transition">
                            <span className="text-lg font-[900]">
                              {plan.name}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 p-4 md:grid-cols-2 gap-4 bg-[#f4f4f4] rounded-b-xl">
                            {plan.products.map((bundle) => {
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
                                    setSelected(bundle.id.toString());
                                    setPrice(bundle.price);
                                    params.set("product", bundle.id.toString());
                                    params.set(
                                      "price",
                                      bundle.price.toString(),
                                    );
                                    params.set(
                                      "productName",
                                      `${bundle?.name}`,
                                    );
                                    window.history.replaceState(
                                      null,
                                      "",
                                      `${window.location.pathname}?${params.toString()}`,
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
                                      ? price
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
                      ))}
                  </div>
                )),
              ),
            )}
      </div>
    </div>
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

export default Bundle;
