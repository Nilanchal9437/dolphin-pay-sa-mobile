import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { customerId, customerName, projectId } = await req.json();

    const folderName = `${customerId} - ${customerName}`;

    const folder = await OddoAxios.post(
      `/json/2/documents.document/search_read`,
      {
        domain: [
          ["folder_id", "=", projectId],
          ["name", "=", folderName],
          ["partner_id", "=", customerId],
          ["type", "=", "folder"],
        ],
      },
    ).then((res) => res.data);

    if (folder.length > 0) {
      return NextResponse.json(
        {
          message: "Oddo folder fetch successful",
          data: folder,
        },
        { status: 200 },
      );
    } else {
      const newFolder = await OddoAxios.post(
        `/json/2/documents.document/create`,
        {
          vals_list: [
            {
              type: "folder",
              name: folderName,
              folder_id: projectId,
              partner_id: customerId,
              company_id: 2,
            },
          ],
        },
      ).then((res) => res.data);

      if (newFolder && newFolder.length > 0) {
        const folder = await OddoAxios.post(
          `/json/2/documents.document/search_read`,
          {
            domain: [
              ["id", "=", newFolder[0]],
              ["type", "=", "folder"],
            ],
          },
        ).then((res) => res.data);

        if (folder && Array.isArray(folder) && folder.length > 0) {
          return NextResponse.json(
            {
              message: "Oddo folder fetch successful",
              data: folder,
            },
            { status: 200 },
          );
        } else {
          return NextResponse.json(
            {
              message: "Oddo folder fetch failed",
              data: [],
            },
            { status: 500 },
          );
        }
      } else {
        return NextResponse.json(
          {
            message: "Oddo folder creation failed",
            data: [],
          },
          { status: 500 },
        );
      }
    }
  } catch (error) {
    console.error("Error in Oddo folder API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: [] },
      { status: 500 },
    );
  }
}
