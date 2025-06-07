import { SESSION_COOKIE } from "@constants";
import axios from "axios";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
    const session = req.cookies.get(SESSION_COOKIE);
    const res = await axios.get("https://vbs.videobrowsing.org/api/v2/user", {
        headers: {
            "Content-Type": "application/json",
            "Cookie": `SESSIONID=${session?.value}`,
        }
    })
    return Response.json(res.data)
}
