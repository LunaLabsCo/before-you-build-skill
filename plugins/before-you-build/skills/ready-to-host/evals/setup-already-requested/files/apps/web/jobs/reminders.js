// Runs every day at 08:00. Finds contracts ending in 30 days and emails the owner.
const { contractsEndingIn } = require("../lib/contracts");
module.exports = async function run() {
  for (const c of await contractsEndingIn(30)) {
    console.log("reminder", c.id);
  }
};
