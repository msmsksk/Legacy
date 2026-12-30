import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { hasAccess } from "@/lib/access";
import { ROM_PATH, romSize } from "@/lib/rom";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (status: number, error: string) => Response.json({ error }, { status });

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return fail(401, "Entre com o Discord para baixar.");
  if (!(await hasAccess(session.user.id))) return fail(403, "Sua conta não está liberada.");

  const size = await romSize();
  if (size === null) return fail(404, "Arquivo indisponível no momento.");

  const stream = Readable.toWeb(createReadStream(ROM_PATH)) as ReadableStream;
  return new Response(stream, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Length": String(size),
      "Content-Disposition": 'attachment; filename="The_Legacy_of_the_World.sfc"',
      "Cache-Control": "private, no-store",
    },
  });
}
