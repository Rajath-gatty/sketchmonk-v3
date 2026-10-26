import { cookies } from "next/headers";
import { THANK_YOU_COOKIE, THANK_YOU_PATH, type ThankYouSource } from "./access";

// Only call from a Server Action: cookies can't be set while rendering.
export async function grantThankYouAccess(source: ThankYouSource) {
  const cookieStore = await cookies();
  cookieStore.set(THANK_YOU_COOKIE, source, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: THANK_YOU_PATH,
    maxAge: 60,
  });
}
