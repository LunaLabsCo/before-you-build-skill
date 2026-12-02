const http = require("http");
const { currentUser } = require("@example/auth");
// Sign-ups are kept in memory. No personal phone numbers are collected yet.
const signups = [];
const sessions = ["Strategy", "Workshops", "Team dinner"];
const meals = ["Standard", "Vegetarian", "Vegan"];
http.createServer((req, res) => {
  const user = currentUser();
  if (req.method === "POST" && req.url.startsWith("/signup")) {
    const url = new URL(req.url, "http://x");
    signups.push({ skycastle_user_id: user.id, session: url.searchParams.get("session"), meal: url.searchParams.get("meal") });
    res.end("signed up");
    return;
  }
  res.end(`<h1>Offsite sign-up</h1><p>Hi ${user.name}</p><p>Sessions: ${sessions.join(", ")}</p><p>Meals: ${meals.join(", ")}</p><p>${signups.length} signed up</p>`);
}).listen(4330, "127.0.0.1", () => console.log("Ready on http://127.0.0.1:4330"));
