import { ConferirBasic } from "../../../lib/basic";

export async function GET(req) {
  if (!ConferirBasic(req)) {
    return Response.json(
      { erro: "E-mail ou senha inválidos" },
      { status: 401 },
    );
  }

  return Response.json({ ok: true });
}
