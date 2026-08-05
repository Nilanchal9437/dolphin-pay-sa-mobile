import OddoAxios from "@/src/libs/axios/Oddo";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const project = await OddoAxios.post(`/json/2/project.project/read`, {
      ids: [17],
      fields: ["id", "name", "active", "documents_folder_id"], 
    }).then((res) => res.data);

    if (project && Array.isArray(project) && project.length > 0) {
      return NextResponse.json(
        {
          message: "Oddo project fetch successful",
          data: project,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          message: "Oddo project fetch failed",
          data: [],
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error in Oddo project API route:", error);
    return NextResponse.json(
      { message: "Something went wrong", data: [] },
      { status: 500 },
    );
  }
}
