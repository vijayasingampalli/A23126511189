const app = require("./app");

const PORT = 3000;

app.listen(PORT, () => {
  console.log(
    `Vehicle Scheduler running on port ${PORT}`
  );
});