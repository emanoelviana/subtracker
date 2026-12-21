export function ConferirBasic(req) {
  const [tipo, valor] = (req.headers.get("authorization") ?? "").split(" ");
  if (tipo !== "Basic" || !valor) return false;

  const [email, senha] = atob(valor).split(":");
  return email === "emanoel" && senha === "1234";
}
