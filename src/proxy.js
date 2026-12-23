export { auth as proxy } from "@/auth";

export const config = {
  matcher: ["/((?!login|signup|api/auth|_next|images|favicon.ico).*)"],
};
