import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    const searchResponse = await OddoAxios.post(
      `/json/2/res.partner/search_read`,
      {
        domain: [["email", "=", email]], 
        limit: 1,
      },
    ).then((res) => res.data);
    

    if (searchResponse && searchResponse.length > 0) {
      
      return NextResponse.json(
        {
          message: "Customer details fetched successfully....",
          data: searchResponse,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message: "Please signup and try again.....",
          data: searchResponse,
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo fetching customer details API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: null },
      { status: 500 },
    );
  }
}
