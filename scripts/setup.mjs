import { db } from "../src/lib/db.js";

// try {
//   await db.execute(`
//         CREATE TABLE IF NOT EXISTS subscriptions (
//             id INTEGER PRIMARY KEY AUTOINCREMENT,
//             name TEXT NOT NULL,
//             price REAL NOT NULL,
//             billing TEXT NOT NULL,
//             revenue TEXT,
//             situation INTEGER NOT NULL DEFAULT 1,
//             creation TEXT DEFAULT CURRENT_TIMESTAMP,
//             category TEXT
//             );
//             `);
//   console.log("Tabela criada ou já existente");
// } catch (error) {
//   console.error("Erro ao criar tabela", error);
//   process.exitCode = 1;
// }

// try {
//   await db.execute(`
//         CREATE TABLE IF NOT EXISTS users (
//         id INTEGER PRIMARY KEY AUTOINCREMENT,
//         name TEXT NOT NULL,
//         email TEXT NOT NULL,
//         photo TEXT,
//         creation TEXT NOT NULL
//         )
//         `);
// } catch (error) {
//   console.error("Erro ao criar tabela de usuários", error);
//   process.exitCode = 1;
// }

// SELECT * from subscriptions

// try {
//   await db.execute(`
//     INSERT INTO subscriptions (name, price, billing, situation, category) VALUES ('ChatGpt', 109.00, 'Mensal', 1, 'AI')
//     `);
//   console.log("Deu certo");
// } catch (error) {
//   console.error("Deu errado", error);
// }

// try {
//   const selecao = await db.execute(`SELECT * from subscriptions`);
//   console.log("deu certoo");
//   console.log(selecao.rows[0].name);
// } catch (error) {
//   console.error("deu erro", error);
// }

// try {
//   await db.execute(`
//     INSERT INTO users (name, email, photo, creation) VALUES ('Russeu', 'russeu@gmail.com', 'http://google.com', '10/11/2026')
//     `);
// } catch (e) {
//   console.error("Erro", e);
// }

// try {
//   const selecao2 = await db.execute(`SELECT * from users`);
//   console.log(selecao2.rows[0]);
// } catch (e) {
//   console.error("Erro", e);
// }

// try {
//   await db.execute(`ALTER TABLE users ADD COLUMN admin INTEGER`);
// } catch (e) {
//   console.error("Erro", e);
// }

// try {
//   await db.execute(
//     `ALTER TABLE users ADD COLUMN vip INTEGER NOT NULL DEFAULT 0`,
//   );
// } catch (error) {
//   console.error("Erro", error);
// }

// try {
//   await db.execute(`ALTER TABLE users DROP COLUMN creation`);
// } catch (error) {
//   console.error("Erro", error);
// }

// try {
//   await db.execute(`DELETE FROM users WHERE id IN (1, 2,3)`);
// } catch (error) {
//   console.error(error);
// }

// await db.execute(`ALTER TABLE users DROP COLUMN vip`);

// await db.execute(
//   `ALTER TABLE users ADD COLUMN created_at TEXT DEFAUL CURRENT_TIMESTAMP`,
// );

// await db.execute(
//   `INSERT INTO users (name, email, photo, admin) VALUES ('Emanoel', 'emanoelvianads@gmail.com', 'google.com', 1)`,
// );

// await db.execute(`DROP TABLE users`);

// INSERT, UPDATE, DELETE

// await db.execute(`
//   CREATE TABLE IF NOT EXISTS usuarios (
//   id INTEGER PRIMARY KEY AUTOINCREMENT,
//   name TEXT NOT NULL,
//   email TEXT NOT NULL,
//   image TEXT,
//   created_at TEXT DEFAULT CURRENT_TIMESTAMP
//   )
//   `);

// await db.execute(
//   `ALTER TABLE usuarios ADD COLUMN role INTEGER NOT NULL DEFAULT 4 CHECK (role BETWEEN 1 AND 4)`,
// );

// await db.execute(
//   `ALTER TABLE usuarios UPDATE COLUMN created_at TEXT DEFAULT CURRENT_TIMESTAMP NOT NULL`,
// );

// await db.execute(
//   `INSERT INTO usuarios (name, email, image, role) VALUES ('Carlos Almeida', 'debora@gmail.com', 'https://google.com', 3) `,
// );

// await db.execute(`UPDATE usuarios SET name = 'Lucas Aquino' WHERE id = '2'`);

// await db.execute(
//   `UPDATE usuarios SET email = 'carlosalmeida@gmail.com' WHERE id= '4'`,
// );

// await db.execute(`DELETE FROM usuarios WHERE id = '4'`);

// try {
//   const gmail = await db.execute(
//     `SELECT * FROM usuarios WHERE email LIKE '%gmail.com%'`,
//   );
//   console.log(gmail.rows);
// } catch (e) {
//   console.error(e);
// }

// try {
//   const filteredRole = await db.execute(
//     `SELECT name, role FROM usuarios ORDER BY role ASC`,
//   );
//   console.log(filteredRole);
// } catch (error) {
//   console.error(error);
// }

// try {
//   const filteredRole = await db.execute(
//     `SELECT name, role FROM usuarios ORDER BY role DESC`,
//   );
//   console.log(filteredRole);
// } catch (error) {
//   console.error(error);
// }

// try {
//   const sum = await db.execute(
//     `SELECT sum(price) FROM subscriptions WHERE situation = 0`,
//   );
//   console.log(sum.rows[0]["sum(price)"]);
// } catch (error) {
//   console.error(error);
// }

// try {
//   const count = await db.execute(
//     `SELECT count(situation) FROM subscriptions WHERE situation = 1`,
//   );
//   console.log(count);
// } catch (error) {
//   console.error(error);
// }

// try {
//   const avarage = await db.execute(
//     `SELECT avg(price) FROM subscriptions WHERE situation = 1`,
//   );
//   console.log(`AVARAGE: ${avarage.rows[0]["avg(price)"]}`);
// } catch (error) {
//   console.log(error);
// }

// try {
//   const group1 = await db.execute(
//     `SELECT billing, situation FROM subscriptions GROUP BY billing, situation`,
//   );
//   console.log(group1.rows);
// } catch (e) {
//   console.error(e);
// }

// try {
//   const groupCount = await db.execute(
//     `SELECT billing AS PD, sum(price) AS PRICE, count(*) AS QT FROM subscriptions GROUP BY billing ORDER BY price ASC`,
//   );
//   console.log(groupCount.rows);
// } catch (error) {
//   console.error(error);
// }

// Lista de assinaturas
// Qnt. de assiantuas ativas
// Valor total das assinaturas ativas

const getSubscriptionList = async (selection = "*", from = "subscriptions") => {
  try {
    const subscriptionList = await db.execute(
      `SELECT ${selection} FROM ${from}`,
    );

    return subscriptionList?.rows ?? [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

console.log(await getSubscriptionList(db));
