import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { stock_lot_id, simcardNumber } = await req.json();

    const searchResponse = await OddoAxios.post(
      `/json/2/stock.lot/search_read`,
      {
        domain: [
          ["id", "=", Number(stock_lot_id)],
          ["company_id", "=", 2],
        ],
      },
    ).then((res) => res.data);

    if (searchResponse && searchResponse.length > 0) {
      try {
        const response = await OddoAxios.post(`/json/2/stock.lot/write`, {
          ids: [Number(stock_lot_id)],
          vals: {
            sim_msisdn: Number(simcardNumber),
          },
        }).then((res) => res.data);

        if (response) {
          return NextResponse.json(
            {
              message: "Stock lot updated successfully!",
              data: response,
            },
            { status: 200 },
          );
        } else {
          return NextResponse.json(
            {
              message: "Stock lot error in updating and fetching details",
              data: response,
            },
            { status: 500 },
          );
        }
      } catch (errs) {
        return NextResponse.json(
          {
            message: "Error in fetching Stock lot details",
            data: errs,
          },
          { status: 500 },
        );
      }
    }
  } catch (error) {
    console.error("Error in Oddo Stock lot API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: null },
      { status: 500 },
    );
  }
}
