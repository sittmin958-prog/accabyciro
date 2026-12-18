import { NextResponse } from "next/server";
import { SESSION_COOKIE, signSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || "";

    if (!adminEmail || !adminPassword) {
      return NextResponse.json(
        { error: "ADMIN_EMAIL သို့မဟုတ် ADMIN_PASSWORD ကို .env.local ထဲတွင် မသတ်မှတ်ရသေးပါ။" },
        { status: 500 }
      );
    }

    if (email === adminEmail && password === adminPassword) {
      const token = signSession({ email, role: "admin" });
      const res = NextResponse.json({ ok: true, role: "admin" });
      res.cookies.set(SESSION_COOKIE, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    return NextResponse.json(
      { error: "Email သို့မဟုတ် Password မှားယွင်းနေပါသည်။" },
      { status: 401 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
