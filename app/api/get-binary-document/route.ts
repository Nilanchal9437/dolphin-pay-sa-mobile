import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const {
      customerId,
      folderId,
      kycDocumentName,
      selfiDocumentName,
      attachment_ids,
    } = await req.json();

    const kycBinary = await OddoAxios.post(
      `/json/2/documents.document/search_read`,
      {
        domain: [
          ["folder_id", "=", folderId],
          ["name", "=", kycDocumentName],
          ["partner_id", "=", customerId],
          ["type", "=", "binary"],
        ],
        fields: ["id", "name"],
      },
    ).then((res) => res.data);

    const selfiBinary = await OddoAxios.post(
      `/json/2/documents.document/search_read`,
      {
        domain: [
          ["folder_id", "=", folderId],
          ["name", "=", selfiDocumentName],
          ["partner_id", "=", customerId],
          ["type", "=", "binary"],
        ],
        fields: ["id", "name"],
      },
    ).then((res) => res.data);

    const binary = [];

    if (kycBinary.length > 0) {
      binary.push(kycBinary[0]);
    } else {
      const newBinary = await OddoAxios.post(
        `/json/2/documents.document/create`,
        {
          vals_list: [
            {
              type: "binary",
              attachment_id: parseInt(attachment_ids[1]),
              name: kycDocumentName,
              folder_id: folderId,
              partner_id: customerId,
              company_id: 2,
            },
          ],
        },
      ).then((res) => res.data);

      if (newBinary && newBinary.length > 0) {
        const folder = await OddoAxios.post(
          `/json/2/documents.document/search_read`,
          {
            domain: [
              ["id", "=", newBinary[0]],
              ["type", "=", "binary"],
            ],
            fields: ["id", "name"],
          },
        ).then((res) => res.data);

        if (folder && Array.isArray(folder) && folder.length > 0) {
          binary.push(folder[0]);
        }
      }
    }

    if (selfiBinary.length > 0) {
      binary.push(selfiBinary[0]);
    } else {
      const newBinary = await OddoAxios.post(
        `/json/2/documents.document/create`,
        {
          vals_list: [
            {
              type: "binary",
              attachment_id: parseInt(attachment_ids[0]),
              name: selfiDocumentName,
              folder_id: folderId,
              partner_id: customerId,
              company_id: 2,
            },
          ],
        },
      ).then((res) => res.data);

      if (newBinary && newBinary.length > 0) {
        const folder = await OddoAxios.post(
          `/json/2/documents.document/search_read`,
          {
            domain: [
              ["id", "=", newBinary[0]],
              ["type", "=", "binary"],
            ],
            fields: ["id", "name"],
          },
        ).then((res) => res.data);

        if (folder && Array.isArray(folder) && folder.length > 0) {
          binary.push(folder[0]);
        }
      }
    }

    if (binary.length > 0) {
      return NextResponse.json(
        {
          message: "Oddo binary fetch successful",
          data: binary,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message: "Oddo binary creation failed",
          data: [],
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo binary API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: [] },
      { status: 500 },
    );
  }
}
