import mvnxAxios from "@/src/libs/axios/mvnxAxios";
import { NextRequest, NextResponse } from "next/server";
import { mvnxSearchContactResponse, CustomerResponse } from "@/src/types";

export async function POST(req: NextRequest) {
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

  try {
    const searchResponse: mvnxSearchContactResponse = await mvnxAxios
      .get(`/crm/v1/dlphn/contact?page=1&limit=1&email=${email.toUpperCase()}`)
      .then((res) => res.data);

    if (searchResponse?.data?.length === 0) {
      try {
        const account: CustomerResponse = await mvnxAxios
          .post(`/crm/v1/dlphn/account/customer`, {
            emailAddress: email.toUpperCase(),
            isResidential: true,
            detail: {
              title: title.toUpperCase(),
              firstname: firstName.toUpperCase(),
              lastname: lastName.toUpperCase(),
              creditLimit: 0,
              hasDeposit: false,
              identification: {
                idType: nationality === "sa" ? "ID" : "PASSPORT",
                idNumber:
                  nationality === "sa"
                    ? saId.toUpperCase()
                    : passport.toUpperCase(),
              },
              billMedia: {
                mediaType: "EMAIL",
                emailAddress: email.toUpperCase(),
                generationLevel: "ACCOUNT",
                language: "en-gb",
              },
            },
            address: [
              {
                addressType: "BILLING",
                streetNo: streetNumber.toUpperCase(),
                streetName: streetName.toUpperCase(),
                suburb: suburb.toUpperCase(),
                city: city.toUpperCase(),
                stateOrProvince: province.toUpperCase(),
                postCode: postalCode.toUpperCase(),
                country: country.toUpperCase(),
              },
            ],
            phone: {
              phoneNumber: phone,
              contactType: "MOBILE_NO",
            },
            contact: {
              email: [{ emailAddress: email.toUpperCase(), displayOrder: 1 }],
              useParentAddressType: "BILLING",
              primaryContactRole: "CUSTOMER",
              isServiceOwner: false,
            },
            customer: {
              isResidential: true,
              detail: {
                firstname: firstName.toUpperCase(),
                lastname: lastName.toUpperCase(),
                requireSecurityQuestions: false,
              },
              address: [
                {
                  addressType: "POSTAL",
                  streetNo: streetNumber.toUpperCase(),
                  streetName: streetName.toUpperCase(),
                  suburb: suburb.toUpperCase(),
                  city: city.toUpperCase(),
                  stateOrProvince: province.toUpperCase(),
                  postCode: postalCode.toUpperCase(),
                  country: country.toUpperCase(),
                },
              ],
            },
            taxScheme: {
              id: "VD8",
            },
            collectionPlan: {
              id: "DT01",
            },
          })
          .then((res) => res.data);

        return NextResponse.json(
          {
            message: "Customer created successfully!",
            data: account,
          },
          { status: 200 },
        );
      } catch (error) {
        console.error(
          "Error in mvnx customer creation route API route:",
          error,
        );
        return NextResponse.json(
          { message: "Something went wrong", data: error },
          { status: 500 },
        );
      }
    } else {
      return NextResponse.json(
        { message: "This user already exsist!", data: searchResponse.data },
        { status: 200 },
      );
    }
  } catch (error) {
    try {
      const account = await mvnxAxios
        .post(`/crm/v1/dlphn/account/customer`, {
          emailAddress: email.toUpperCase(),
          isResidential: true,
          detail: {
            title: title.toUpperCase(),
            firstname: firstName.toUpperCase(),
            lastname: lastName.toUpperCase(),
            creditLimit: 0,
            hasDeposit: false,
            identification: {
              idType: nationality === "sa" ? "ID" : "PASSPORT",
              idNumber:
                nationality === "sa"
                  ? saId.toUpperCase()
                  : passport.toUpperCase(),
            },
            billMedia: {
              mediaType: "EMAIL",
              emailAddress: email.toUpperCase(),
              generationLevel: "ACCOUNT",
              language: "en-gb",
            },
          },
          address: [
            {
              addressType: "BILLING",
              streetNo: streetNumber.toUpperCase(),
              streetName: streetName.toUpperCase(),
              suburb: suburb.toUpperCase(),
              city: city.toUpperCase(),
              stateOrProvince: province.toUpperCase(),
              postCode: postalCode.toUpperCase(),
              country: country.toUpperCase(),
            },
          ],
          phone: {
            phoneNumber: phone,
            contactType: "MOBILE_NO",
          },
          contact: {
            email: [{ emailAddress: email.toUpperCase(), displayOrder: 1 }],
            useParentAddressType: "BILLING",
            primaryContactRole: "CUSTOMER",
            isAccountOwner: false,
            isServiceOwner: false,
          },
          customer: {
            isResidential: true,
            detail: {
              firstname: firstName.toUpperCase(),
              lastname: lastName.toUpperCase(),
              requireSecurityQuestions: false,
            },
            address: [
              {
                addressType: "POSTAL",
                streetNo: streetNumber.toUpperCase(),
                streetName: streetName.toUpperCase(),
                suburb: suburb.toUpperCase(),
                city: city.toUpperCase(),
                stateOrProvince: province.toUpperCase(),
                postCode: postalCode.toUpperCase(),
                country: country.toUpperCase(),
              },
            ],
          },
          taxScheme: {
            id: "VD8",
          },
          collectionPlan: {
            id: "DT01",
          },
        })
        .then((res) => res.data);

      return NextResponse.json(
        {
          message: "Customer created successfully!",
          data: account,
        },
        { status: 200 },
      );
    } catch (error) {
      console.error("Error in mvnx customer creation route API route:", error);
      return NextResponse.json(
        { message: "Something went wrong", data: null },
        { status: 500 },
      );
    }
  }
}
