import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try { 
    const country = await OddoAxios.post(`/json/2/res.country/search_read`, {
      domain: [["name", "ilike", "a%"]],
      fields: ["name"],
    }).then((res) => res.data);

    if (country && Array.isArray(country) && country.length > 0) {
      return NextResponse.json(
        {
          message: "Oddo country fetch successful",
          data: country,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message: "Oddo country fetch failed",
          data: [],
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo country API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: [] },
      { status: 500 },
    );
  }
}
