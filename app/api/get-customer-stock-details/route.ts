import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, imsi } = await req.json();

    const response = await OddoAxios.post(`/json/2/res.partner/search_read`, {
      domain: [
        ["email", "=", email],
        ["company_id", "in", [2, false]],
      ],
      limit: 1,
    }).then((res) => res.data);

    if (response && Array.isArray(response) && response.length > 0) {
      try {
        const stock = await OddoAxios.post(`/json/2/stock.picking/search_read`, {
          domain: [
            ["lot_id.name", "=", imsi],
            ["company_id", "=", 2],
          ], 
        }).then((res) => res.data);

        if (stock && Array.isArray(stock) && stock.length > 0) {
          try {
            const delivery = await OddoAxios.post(
              `/json/2/stock.lot/search_read`,
              {
                domain: [
                  ["id", "=", stock[0].lot_id[0]],
                  ["company_id", "=", 2],
                ],
              },
            ).then((res) => res.data);

            if (delivery && Array.isArray(delivery) && delivery.length > 0) {
              try {
                const emailChecking = await OddoAxios.post(
                  `/json/2/stock.picking/search`,
                  {
                    domain: [
                      ["lot_id.name", "=", imsi],
                      ["partner_id.id", "=", response[0].id],
                      ["company_id", "=", 2],
                      ["state", "=", "done"],
                    ],
                    limit: 1,
                  },
                ).then((res) => res.data);

                if (
                  emailChecking &&
                  Array.isArray(emailChecking) &&
                  emailChecking.length > 0
                ) {
                  return NextResponse.json(
                    {
                      message: "This SIM has already been activated.",
                      data: {
                        email: response[0].email,
                        partner_id: response[0].id,
                        serial_number_id: stock[0].id,
                        stock_lot_id: delivery[0].id,
                        delivery: delivery,
                        stock: stock
                      },
                    },
                    { status: 200 },
                  );
                } else {
                  return NextResponse.json(
                    {
                      message:
                        "We couldn't verify those details. Please check your serial number and email and try again.",
                      data: null,
                    },
                    { status: 500 },
                  );
                }
              } catch (error) {
                console.error(
                  "Error in Oddo IMSI error fetching API route:",
                  error,
                );
                return NextResponse.json(
                  {
                    message:
                      "We couldn't verify those details. Please check your serial number and email and try again.",
                    data: null,
                  },
                  { status: 500 },
                );
              }
            } else {
              return NextResponse.json(
                {
                  message:
                    "We couldn't verify those details. Please check your serial number and email and try again.",
                  data: null,
                },
                { status: 500 },
              );
            }
          } catch (error) {
            console.error(
              "Error in Oddo IMSI error fetching API route:",
              error,
            );
            return NextResponse.json(
              {
                message:
                  "We couldn't verify those details. Please check your serial number and email and try again.",
                data: null,
              },
              { status: 500 },
            );
          }
        } else {
          return NextResponse.json(
            {
              message:
                "We couldn't verify those details. Please check your serial number and email and try again.",
              data: null,
            },
            { status: 500 },
          );
        }
      } catch (error) {
        console.error("Error in Oddo IMSI error fetching API route:", error);
        return NextResponse.json(
          {
            message:
              "We couldn't verify those details. Please check your serial number and email and try again.",
            data: null,
          },
          { status: 500 },
        );
      }
    } else {
      return NextResponse.json(
        {
          message:
            "We couldn't verify those details. Please check your serial number and email and try again.",
          data: null,
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo customer fetching API route:", error);
    return NextResponse.json(
      {
        message:
          "We couldn't verify those details. Please check your serial number and email and try again.",
        data: null,
      },
      { status: 500 },
    );
  }
}
