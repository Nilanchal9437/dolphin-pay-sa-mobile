import mvnxAxios from "@/src/libs/axios/mvnxAxios";
import { NextResponse } from "next/server";
import { Category, Product, ProductsResponse } from "@/src/types";

export async function GET() {
  try {
    let response: Category[] = await mvnxAxios
      .get(`/catalogs/v1/${process.env.NEXT_PUBLIC_MVNX_TENANT}/category/tree`)
      .then((res) => res.data);

    if (response) {
      const categoriesIds: any[] = response
        .map((category: Category) =>
          category.children.map((item: Category) =>
            item.children.map((cat) => cat.children.map((items) => items.id)),
          ),
        )
        .flat(Infinity);

      // 2. Fetch products for every category
      const productsByCategory = await Promise.allSettled(
        categoriesIds.map(async (categoryId: string) => {
          const { data } = await mvnxAxios.get<ProductsResponse>(
            `/catalogs/v1/${process.env.NEXT_PUBLIC_MVNX_TENANT}/products/category/${categoryId}`,
          );

          return {
            categoryId,
            products: data.data,
          };
        }),
      );

      // 3. Create a Map for faster lookup
      const productsMap = new Map<string, Product[]>();

      productsByCategory.forEach((result) => {
        if (result.status === "fulfilled") {
          productsMap.set(result.value.categoryId, result.value.products);
        }
      });

      // 4. Add products to the correct category's children
      const addProductsToCategories = (categories: Category[]): Category[] => {
        return categories
          .map((category) => {
            const products = productsMap.get(category.id) || [];

            const children = addProductsToCategories(category.children);

            return {
              ...category,
              children,
              products,
            };
          })
          .filter(
            (category) =>
              category.children.length > 0 || category?.products?.length > 0,
          );
      };

      const finalCategories = addProductsToCategories(response);

      return NextResponse.json(
        { message: "Bundles fetched successfully", data: finalCategories },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message: "Bundles fetch failed",
          data: response,
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Bundles categories API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: null },
      { status: 500 },
    );
  }
}
