import type { NextRequest } from "next/server";
import { readApprovedDocument } from "@/lib/documents";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { readonly params: Promise<{ document: string }> },
) {
  const file = await readApprovedDocument((await params).document);
  if (!file) return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });

  const inline = file.preview && request.nextUrl.searchParams.get("preview") === "1";

  return new Response(new Uint8Array(file.bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(file.bytes.length),
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${file.filename}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, noarchive",
    },
  });
}
