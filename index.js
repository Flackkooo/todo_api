const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const live_url =
  "mongodb+srv://flackko_db_user:Philips147@mycluster.aq6qwmp.mongodb.net/?appName=MyCluster";
mongoose
  .connect(live_url)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("Mongodb error: ", err));
const router = require("./routes/todoRoutes");
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());
app.use("/todos", router);
app.get("/", (req, res) => {
  res.send("Api is ready for use");
});
app.listen(port, () => {
  console.log("Server is listening on port 3000");
});
