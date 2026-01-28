import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/Db.js";
import dataRoute from "./routes/data.route.js";

dotenv.config();

const app = express();
app.set("trust proxy", true); 
app.use(express.json());

connectDb();

app.use("/", dataRoute);

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
