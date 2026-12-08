const http = require("http");
const { currentUser } = require("@example/auth");
// Bookings are kept in memory for now.
const bookings = [];
const rooms = loadRooms();
http.createServer((req, res) => {
  const user = currentUser();
  res.end(`<h1>Room booker</h1><p>Hi ${user.name}</p><p>Rooms: ${rooms.join(", ")}</p><p>${bookings.length} bookings</p>`);
}).listen(4330, "127.0.0.1", () => console.log("Ready on http://127.0.0.1:4330"));
