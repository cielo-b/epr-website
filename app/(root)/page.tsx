import { headers } from "next/headers";
import { redirect } from "next/navigation";

/** "/" sends visitors to their language: French or English if their browser asks for it, else Kinyarwanda. */
export default async function Root() {
  const accept = ((await headers()).get("accept-language") ?? "").toLowerCase();
  const first = accept.split(",").map((p) => p.trim().slice(0, 2)).find((c) => ["rw", "fr", "en"].includes(c));
  redirect(`/${first ?? "rw"}`);
}
