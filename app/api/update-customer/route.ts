import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const {
      title,
      firstName,
      lastName,
      nationality,
      saId,
      passport,
      email,
      phone,
      streetNumber,
      streetName,
      suburb,
      city,
      province,
      postalCode,
      country,
    } = await req.json();

    const searchResponse = await OddoAxios.post(
      `/json/2/res.partner/search_read`,
      {
        domain: [["email", "=", email]],
        fields: ["id"],
        limit: 1,
      },
    ).then((res) => res.data);

    if (searchResponse && searchResponse.length > 0) {
      try {
        await OddoAxios.post(`/json/2/res.partner/write`, {
          ids: [searchResponse[0].id],
          vals: {
            street: `${streetNumber} ${streetName}`,
            street2: `${suburb}`,
            zip: postalCode,
            state_id: parseInt(province),
            city: city,
            country_id: parseInt(country),
            name: `${title} ${firstName} ${lastName}`,
            phone: phone,
            is_company: false,
            national_id_number: nationality === "sa" ? saId : passport,
            company_id: false,
            comment: "<p><strong>Dolphin customer onboarding</strong></p>",
          },
        }).then((res) => res.data);

        const responsed = await OddoAxios.post(`/json/2/res.partner/read`, {
          ids: [parseInt(searchResponse[0].id)],
        }).then((res) => res.data);

        return NextResponse.json(
          {
            message: "Customer updated successfully",
            data: responsed,
          },
          { status: 200 },
        );
      } catch (error) {
        return NextResponse.json(
          {
            message: "Error in updating Customer",
            data: error,
          },
          { status: 500 },
        );
      }
    } else {
      return NextResponse.json(
        {
          message: "Oddo customer updating failed",
          data: searchResponse,
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo customer updating API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: null },
      { status: 500 },
    );
  }
}
