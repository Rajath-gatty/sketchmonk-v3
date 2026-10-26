import { NextResponse, type NextRequest } from "next/server";
import {
  THANK_YOU_COOKIE,
  THANK_YOU_SOURCE_HEADER,
  isThankYouSource,
} from "./app/thank-you/access";

export function proxy(request: NextRequest) {
  // /thank-you is only reachable right after a successful form submission;
  // see app/thank-you/access.ts.
  const source = request.cookies.get(THANK_YOU_COOKIE)?.value;
  if (!isThankYouSource(source)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // The cookie is left to expire rather than deleted here: one navigation can
  // request the page more than once (Next refetches it after a Server Action
  // sets a cookie), and deleting it on the first request sent the second home.
  const headers = new Headers(request.headers);
  headers.set(THANK_YOU_SOURCE_HEADER, source);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: "/thank-you",
};
