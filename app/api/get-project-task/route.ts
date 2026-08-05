import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { customerId, customerName, projectId, folderId } = await req.json();

    const kycTaskName = `${customerId} - ${customerName}`;

    const kycTask = await OddoAxios.post(`/json/2/project.task/search_read`, {
      domain: [
        ["project_id", "=", projectId],
        ["partner_id", "=", customerId],
        ["name", "=", kycTaskName],
      ],
      fields: ["id", "name"],
      limit: 1,
    }).then((res) => res.data);

    if (kycTask.length > 0) {
      return NextResponse.json(
        {
          message: "Oddo kyc task fetch successful",
          data: kycTask,
        },
        { status: 200 },
      );
    } else {
      const newKycTask = await OddoAxios.post(
        `/json/2/project.task/create`,
        {
          vals_list: [
            {
              name: kycTaskName,
              project_id: projectId,
              partner_id: customerId,
              company_id: 2,
              description: `<p>Representative contact ID: ${customerId}</p><p>Documents folder ID: ${folderId}</p>`,
            },
          ],
        },
      ).then((res) => res.data);

      if (newKycTask && newKycTask.length > 0) {
        const kycTaskNew = await OddoAxios.post(
          `/json/2/project.task/search_read`,
          {
            domain: [
              ["id", "=", newKycTask[0]],
              ["project_id", "=", projectId],
              ["partner_id", "=", customerId],
              ["name", "=", kycTaskName],
            ],
          },
        ).then((res) => res.data);

        if (kycTaskNew && Array.isArray(kycTaskNew) && kycTaskNew.length > 0) {
          return NextResponse.json(
            {
              message: "Oddo kyc task fetch successful",
              data: kycTaskNew,
            },
            { status: 200 },
          );
        } else {
          return NextResponse.json(
            {
              message: "Oddo kyc task fetch failed",
              data: [],
            },
            { status: 500 },
          );
        }
      } else {
        return NextResponse.json(
          {
            message: "Oddo kyc task creation failed",
            data: [],
          },
          { status: 500 },
        );
      }
    }
  } catch (error) {
    console.error("Error in Oddo kyc task API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: [] },
      { status: 500 },
    );
  }
}
