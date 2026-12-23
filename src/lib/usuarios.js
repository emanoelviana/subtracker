import bcrypt from "bcryptjs";

const usuario = {
  id: 1,
  nome: "Emanoel",
  email: "emanoel@mail.com",
  hash: bcrypt.hashSync("senha", 10),
};

export async function conferirLogin(email, senha) {
  if (email !== usuario.email) return null;

  const senhaOk = await bcrypt.compare(senha, usuario.hash);

  return senhaOk
    ? { id: usuario.id, nome: usuario.nome, email: usuario.email }
    : null;
}
