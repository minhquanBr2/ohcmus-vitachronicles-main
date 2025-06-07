import { SESSION_COOKIE } from "@constants";
import axios from "axios";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
    const session = req.cookies.get(SESSION_COOKIE)?.value;
    // console.log("Session:", session);
    const res = await axios.get("https://vbs.videobrowsing.org/api/v2/evaluation/info/list", {
        headers: {
            Cookie: `SESSIONID=${session}`,
        }
    })
        .catch((e) => {
            console.log(e);
            return {
                data: []
            };
        });

    return Response.json(res.data);
}
