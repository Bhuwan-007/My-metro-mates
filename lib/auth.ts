import "server-only";
import { currentUser } from "@clerk/nextjs/server";

const ADMIN_EMAILS = ["chugh.bhuwan@gmail.com"];

// The caller's own Clerk ID, taken from the session. Never trust an ID sent by the browser.
export async function requireUserId() {
  const user = await currentUser();
  if (!user) throw new Error("Unauthorized");
  return user.id;
}

// Only counts email addresses that Clerk has verified.
export async function isAdmin() {
  const user = await currentUser();
  return !!user?.emailAddresses.some(
    (e) => e.verification?.status === "verified" && ADMIN_EMAILS.includes(e.emailAddress)
  );
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Forbidden");
}
