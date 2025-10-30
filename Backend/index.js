import express from "express";
import dotenv from "dotenv";
import cors from "cors"

const app = express();
app.use(cors())
dotenv.config();
const PORT = process.env.PORT || 4000;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

import productRoute from "./routes/product.js";
import authRoute from "./routes/authRoute.js";

app.use("/", productRoute)
app.use("/auth", authRoute)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});