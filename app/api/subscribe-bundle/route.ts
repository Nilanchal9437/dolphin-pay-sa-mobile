import mvnxAxios from "@/src/libs/axios/mvnxAxios";
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: NextRequest) {
  const {
    streetNumber,
    streetName,
    suburb,
    city,
    province,
    postalCode,
    country,
    productId,
    accountId,
    iccid,
  } = await req.json();

  const uuid = uuidv4();

  console.log(
    streetNumber,
    streetName,
    suburb,
    city,
    province,
    postalCode,
    country,
    productId,
    accountId,
    iccid,
    uuid,
  );

  try {
    const subscribe = await mvnxAxios
      .post(`/subscribers/v1/dlphn/subscriber`, {
        transactionId: uuid,
        productId: productId, // Catalog ID
        accountId: accountId, // customer id from mvnx 
        address: [
          {
            addressType: "INSTALLATION",
            streetNo: streetNumber,
            streetName: streetName.toUpperCase(),
            suburb: suburb.toUpperCase(),
            city: city.toUpperCase(),
            stateOrProvince: province.toUpperCase(),
            postCode: postalCode,
            country: country.toUpperCase(),
          },
        ],
      })
      .then((res) => res.data);

    if (subscribe?.length === 0) {
      return NextResponse.json(
        {
          message: "Simcard subscribed successfully!",
          data: subscribe,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message:
            "Simcard bundle subcription failed please try again later.........",
          data: subscribe,
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error(
      "Error in Simcard bundle subcription route API route:",
      error,
    );
    return NextResponse.json(
      { message: "Something went wrong", data: error },
      { status: 500 },
    );
  }
}
