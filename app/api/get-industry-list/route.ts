import OddoAxios from "@/src/libs/axios/Oddo";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const industryList = await OddoAxios.post(
      `/json/2/res.partner.industry/search_read`,
      {
        domain: [["name", "ilike", "a%"]],
        fields: ["name"],
      },
    ).then((res) => res.data);

    if (
      industryList &&
      Array.isArray(industryList) &&
      industryList.length > 0
    ) {
      return NextResponse.json(
        {
          message: "Oddo industry fetch successful",
          data: industryList,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message: "Oddo industry fetch failed",
          data: [],
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo industry API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: [] },
      { status: 500 },
    );
  }
}
