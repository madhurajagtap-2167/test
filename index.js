const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/atmDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const accountRoutes = require("./routes/accountRoutes");
app.use("/api/accounts", accountRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
