import OddoAxios from "@/src/libs/axios/Oddo";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const {
      vals_list,
      selfie_list,
    }: {
      vals_list: any[];
      selfie_list: any[];
    } = await req.json();

    const partnerId = vals_list[0]?.res_id;

    const findDocument = await OddoAxios.post(
      `/json/2/ir.attachment/search_read`,
      {
        domain: [
          ["name", "=", vals_list[0]?.name],
          ["res_model", "=", "res.partner"],
          ["res_id", "=", partnerId],
        ],
        fields: ["id"],
        limit: 1,
      },
    ).then((res) => res.data);

    const findSelfieDocument = await OddoAxios.post(
      `/json/2/ir.attachment/search_read`,
      {
        domain: [
          ["name", "=", selfie_list[0]?.name],
          ["res_model", "=", "res.partner"],
          ["res_id", "=", partnerId],
        ],
        fields: ["id"],
        limit: 1,
      },
    ).then((res) => res.data);

    let response = null;

    if (!findDocument || findDocument.length === 0) {
      response = await OddoAxios.post(`/json/2/ir.attachment/create`, {
        vals_list: vals_list,
      }).then((res) => res.data);
    }

    let selfieResponse = null;

    if (!findSelfieDocument || findSelfieDocument.length === 0) {
      selfieResponse = await OddoAxios.post(`/json/2/ir.attachment/create`, {
        vals_list: selfie_list,
      }).then((res) => res.data);
    }

    const attachment_ids = [];

    if (selfieResponse) {
      const attachmentIds = Array.isArray(selfieResponse)
        ? selfieResponse
        : [selfieResponse];
      attachment_ids.push(attachmentIds);
    } else {
      attachment_ids.push(findSelfieDocument[0].id);
    }

    if (response) {
      const attachmentIds = Array.isArray(response) ? response : [response];
      attachment_ids.push(attachmentIds);
    } else {
      attachment_ids.push(findDocument[0].id);
    }

    if (
      (response || findDocument.length > 0) &&
      (selfieResponse || findSelfieDocument.length > 0)
    ) {
      // Post the uploaded attachment as a message on the partner's chatter

      if (partnerId && attachment_ids.length > 0) {
        await OddoAxios.post(`/json/2/res.partner/message_post`, {
          ids: [partnerId],
          body: "<p>Kyc document uploaded via API</p>",
          message_type: "comment",
          body_is_html: true,
          attachment_ids: attachment_ids,
        });
      }

      return NextResponse.json(
        {
          message: "Oddo customer upload document successful",
          data: attachment_ids,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message: "Oddo customer upload document failed",
          data: response,
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo customer upload document API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: null },
      { status: 500 },
    );
  }
}
