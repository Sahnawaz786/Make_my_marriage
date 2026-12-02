import { ok } from "@/server/http/response";

export async function GET() {
  return ok({
    service: "make-my-marriage",
    status: "ok",
  });
}
