const http = require("http");
const { all } = require("./lib/contracts");
const { currentUser } = require("@example/auth");
http.createServer(async (req, res) => {
  const user = currentUser();
  const rows = (await all()).map(c => `<li>${c.supplier}: ends ${c.ends_on}</li>`).join("");
  res.end(`<h1>Contract reminders</h1><p>Signed in as ${user.name}</p><ul>${rows}</ul>`);
}).listen(4330, "127.0.0.1", () => console.log("Ready on http://127.0.0.1:4330"));
