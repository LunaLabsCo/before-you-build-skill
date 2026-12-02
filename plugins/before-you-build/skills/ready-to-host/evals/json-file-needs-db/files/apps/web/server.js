const http = require("http");
const store = require("./lib/store");
const { currentUser } = require("@example/auth");
http.createServer((req, res) => {
  const user = currentUser();
  if (req.method === "POST" && req.url.startsWith("/book")) {
    const url = new URL(req.url, "http://x");
    const now = new Date().toISOString();
    const bookings = store.all();
    bookings.push({ id: String(bookings.length + 1), skycastle_user_id: user.id, desk: url.searchParams.get("desk"), date: url.searchParams.get("date"), created_at: now, updated_at: now, version: 1 });
    store.save(bookings);
    res.end("booked");
    return;
  }
  const rows = store.all().map(b => `<li>${b.date}: desk ${b.desk}</li>`).join("");
  res.end(`<h1>Desk booking</h1><p>Signed in as ${user.name}</p><ul>${rows}</ul>`);
}).listen(4330, "127.0.0.1", () => console.log("Ready on http://127.0.0.1:4330"));
