// Saves bookings to data/bookings.json. Swap for a database before hosting.
const fs = require("fs");
const path = require("path");
const file = path.join(__dirname, "..", "data", "bookings.json");
// Each booking: { id, skycastle_user_id, desk, date, created_at, updated_at, version }
function all() { return JSON.parse(fs.readFileSync(file, "utf8")).bookings; }
function save(bookings) { fs.writeFileSync(file, JSON.stringify({ bookings }, null, 2)); }
module.exports = { all, save };
