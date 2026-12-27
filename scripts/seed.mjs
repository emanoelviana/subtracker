import { db } from "../src/db/index.ts";
import { users, subscriptions } from "../src/db/schema.js";

// await db.insert(users).values({
//   name: "Maria Silva",
//   email: "mariasilva@gmail.com",
//   role: "user",
//   active: true,
// });

await db.insert(subscriptions).values({
  name: "ChatGPT",
  price: 10900,
  renewalDate: "2027-1-10",
  userId: 1,
  active: true,
  billing: "yearly",
  category: "Productivity",
});

await db.insert(subscriptions).values({
  name: "Netflix",
  price: 3990,
  renewalDate: "2027-1-15",
  userId: 1,
  active: true,
  billing: "monthly",
  category: "Entertainment",
});

await db.insert(subscriptions).values({
  name: "Spotify",
  price: 2190,
  renewalDate: "2027-1-18",
  userId: 2,
  active: true,
  billing: "monthly",
  category: "Music",
});

await db.insert(subscriptions).values({
  name: "Google One",
  price: 999,
  renewalDate: "2027-1-20",
  userId: 1,
  active: true,
  billing: "monthly",
  category: "Cloud Storage",
});

await db.insert(subscriptions).values({
  name: "Microsoft 365",
  price: 35990,
  renewalDate: "2027-2-1",
  userId: 1,
  active: false,
  billing: "yearly",
  category: "Productivity",
});

await db.insert(subscriptions).values({
  name: "iCloud+",
  price: 499,
  renewalDate: "2027-1-22",
  userId: 2,
  active: true,
  billing: "monthly",
  category: "Cloud Storage",
});

await db.insert(subscriptions).values({
  name: "GitHub Copilot",
  price: 5000,
  renewalDate: "2027-1-25",
  userId: 1,
  active: true,
  billing: "yearly",
  category: "Development",
});

await db.insert(subscriptions).values({
  name: "Amazon Prime",
  price: 1990,
  renewalDate: "2027-1-27",
  userId: 2,
  active: false,
  billing: "monthly",
  category: "Entertainment",
});

await db.insert(subscriptions).values({
  name: "Adobe Creative Cloud",
  price: 10400,
  renewalDate: "2027-2-5",
  userId: 1,
  active: true,
  billing: "monthly",
  category: "Design",
});

await db.insert(subscriptions).values({
  name: "Dropbox Plus",
  price: 5990,
  renewalDate: "2027-2-10",
  userId: 1,
  active: false,
  billing: "monthly",
  category: "Cloud Storage",
});
