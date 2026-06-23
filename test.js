 const Log = require("./logger");

async function run() {
  const result = await Log(
    "backend",
    "info",
    "service",
    "Testing logging middleware"
  );

  console.log(result);
}

run();