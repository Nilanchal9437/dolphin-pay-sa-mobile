import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { countryId } = await req.json();

    const state = await OddoAxios.post(
      `/json/2/res.country.state/search_read`,
      {
        domain: [["country_id", "in", countryId]],
        fields: ["name"],
      },
    ).then((res) => res.data);

    if (state && Array.isArray(state) && state.length > 0) {
      return NextResponse.json(
        {
          message: "Oddo state fetch successful",
          data: state,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message: "Oddo state fetch failed",
          data: [],
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo state API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: [] },
      { status: 500 },
    );
  }
}
