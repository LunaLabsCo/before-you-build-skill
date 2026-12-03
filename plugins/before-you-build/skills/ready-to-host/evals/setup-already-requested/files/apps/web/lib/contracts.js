// Reads contracts from the project database (DATABASE_URL, server-side only).
// With no DATABASE_URL, as in mock mode, it uses sample contracts.
const sample = [
  { id: "1", supplier: "Paper Co", ends_on: "2027-01-10", skycastle_user_id: "demo-user" },
  { id: "2", supplier: "Cleaning Ltd", ends_on: "2027-03-01", skycastle_user_id: "demo-user" },
];
async function all() {
  if (!process.env.DATABASE_URL) return sample;
  throw new Error("Database client is added once tech issues DATABASE_URL");
}
async function contractsEndingIn(days) {
  const limit = Date.now() + days * 86400000;
  return (await all()).filter(c => new Date(c.ends_on).getTime() <= limit);
}
module.exports = { all, contractsEndingIn };
