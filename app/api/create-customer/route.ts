import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Check if a customer with this email already exists
    if (body.email) {
      const searchResponse = await OddoAxios.post(
        `/json/2/res.partner/search_read`,
        {
          domain: [["email", "=", body.email]],
          fields: ["id"],
          limit: 1,
        },
      ).then((res) => res.data);

      if (searchResponse && searchResponse.length > 0) {
        try {
          const response = await OddoAxios.post(`/json/2/res.partner/read`, {
            ids: [parseInt(searchResponse[0].id)],
            fields: ["company_id"],
          }).then((res) => res.data);

          if (response && Array.isArray(response) && response.length > 0) {
            if (response[0].company_id[0] === 1) {
              try {
                await OddoAxios.post(`/json/2/res.partner/write`, {
                  ids: [response[0].id],
                  vals: {
                    street: body.street,
                    city: body.city,
                    country_code: body.country_code,
                    name: body.name,
                    phone: body.phone,
                    is_company: body.is_company,
                    national_id_number: body.national_id_number,
                    company_type: body.company_type,
                    company_id: false,
                  },
                }).then((res) => res.data);

                const responsed = await OddoAxios.post(
                  `/json/2/res.partner/read`,
                  {
                    ids: [parseInt(searchResponse[0].id)],
                  },
                ).then((res) => res.data);

                return NextResponse.json(
                  {
                    message: "Customer already exists",
                    data: responsed,
                  },
                  { status: 200 },
                );
              } catch (error) {
                return NextResponse.json(
                  {
                    message: "Error in fetching and updating Customer",
                    data: error,
                  },
                  { status: 500 },
                );
              }
            } else {
              try {
                await OddoAxios.post(`/json/2/res.partner/write`, {
                  ids: [response[0].id],
                  vals: {
                    street: body.street,
                    city: body.city,
                    country_code: body.country_code,
                    name: body.name,
                    phone: body.phone,
                    is_company: body.is_company,
                    national_id_number: body.national_id_number,
                    company_type: body.company_type,
                  },
                }).then((res) => res.data);

                const responsed = await OddoAxios.post(
                  `/json/2/res.partner/read`,
                  {
                    ids: [parseInt(searchResponse[0].id)],
                  },
                ).then((res) => res.data);

                return NextResponse.json(
                  {
                    message: "Customer already exists",
                    data: responsed,
                  },
                  { status: 200 },
                );
              } catch (error) {
                return NextResponse.json(
                  {
                    message: "Error in fetching and updating Customer",
                    data: error,
                  },
                  { status: 500 },
                );
              }
            }
          } else {
            return NextResponse.json(
              {
                message:
                  "Customer already exists but error in updating and fetching details",
                data: response,
              },
              { status: 500 },
            );
          }
        } catch (errs) {
          return NextResponse.json(
            {
              message: "Error in fetching customer details",
              data: errs,
            },
            { status: 500 },
          );
        }
      }
    }

    // No existing customer found — create a new one
    let response = await OddoAxios.post(`/json/2/res.partner/create`, {
      vals_list: [{ ...body, company_id: 2 }],
    }).then((res) => res.data);

    if (response) {
      return NextResponse.json(
        {
          message: "Oddo customer generated successful",
          data: response,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message: "Oddo customer generated failed",
          data: response,
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo customer generated API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: null },
      { status: 500 },
    );
  }
}
