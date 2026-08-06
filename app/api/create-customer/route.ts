import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const {
      registrationType,
      title,
      firstName,
      lastName,
      nationality,
      saId,
      passport,
      companyName,
      companyRegistration,
      industry,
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

    if (registrationType === "company") {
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
                    street: `${streetName} ${streetNumber}`,
                    street2: `${suburb}`,
                    zip: postalCode,
                    city: city,
                    country_id: parseInt(country),
                    industry_id: parseInt(industry),
                    name: `${companyName}`,
                    ref: companyRegistration,
                    company_type: "company",
                    phone: phone,
                    is_company: true,
                    national_id_number: nationality === "sa" ? saId : passport,
                    company_id: false,
                    comment:
                      "<p><strong>Dolphin customer onboarding</strong></p>",
                    state_id: parseInt(province),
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
                    street: `${streetName} ${streetNumber}`,
                    street2: `${suburb}`,
                    zip: postalCode,
                    state_id: parseInt(province),
                    city: city,
                    country_id: parseInt(country),
                    industry_id: parseInt(industry),
                    name: `${companyName}`,
                    ref: companyRegistration,
                    company_type: "company",
                    phone: phone,
                    is_company: true,
                    national_id_number: nationality === "sa" ? saId : passport,
                    comment:
                      "<p><strong>Dolphin customer onboarding</strong></p>",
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
      } else {
        // No existing customer found — create a new one
        let response = await OddoAxios.post(`/json/2/res.partner/create`, {
          vals_list: [
            {
              street: `${streetName} ${streetNumber}`,
              street2: `${suburb}`,
              zip: postalCode,
              state_id: parseInt(province),
              city: city,
              country_id: parseInt(country),
              industry_id: parseInt(industry),
              name: `${companyName}`,
              ref: companyRegistration,
              company_type: "company",
              phone: phone,
              email: email,
              is_company: true,
              national_id_number: nationality === "sa" ? saId : passport,
              comment: "<p><strong>Dolphin customer onboarding</strong></p>",
              company_id: 2,
            },
          ],
        }).then((res) => res.data);

        if (response) {
          const responsed = await OddoAxios.post(`/json/2/res.partner/read`, {
            ids: [parseInt(searchResponse[0].id)],
          }).then((res) => res.data);

          return NextResponse.json(
            {
              message: "Customer already exists",
              data: responsed,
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
      }
    } else {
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
                    street: `${streetName} ${streetNumber}`,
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
                    comment:
                      "<p><strong>Dolphin customer onboarding</strong></p>",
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
                    street: `${streetName} ${streetNumber}`,
                    street2: `${suburb}`,
                    zip: postalCode,
                    state_id: parseInt(province),
                    city: city,
                    country_id: parseInt(country),
                    name: `${title} ${firstName} ${lastName}`,
                    phone: phone,
                    is_company: false,
                    national_id_number: nationality === "sa" ? saId : passport,
                    comment:
                      "<p><strong>Dolphin customer onboarding</strong></p>",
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
      } else {
        // No existing customer found — create a new one
        let response = await OddoAxios.post(`/json/2/res.partner/create`, {
          vals_list: [
            {
              street: `${streetName} ${streetNumber}`,
              street2: `${suburb}`,
              zip: postalCode,
              state_id: parseInt(province),
              city: city,
              country_id: parseInt(country),
              name: `${title} ${firstName} ${lastName}`,
              phone: phone,
              email: email,
              is_company: false,
              national_id_number: nationality === "sa" ? saId : passport,
              comment: "<p><strong>Dolphin customer onboarding</strong></p>",
              company_id: 2,
            },
          ],
        }).then((res) => res.data);

        if (response) {
          const responsed = await OddoAxios.post(`/json/2/res.partner/read`, {
            ids: [parseInt(searchResponse[0].id)],
          }).then((res) => res.data);

          return NextResponse.json(
            {
              message: "Customer already exists",
              data: responsed,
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
      }
    }
  } catch (error) {
    console.error("Error in Oddo customer generated API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: null },
      { status: 500 },
    );
  }
}
