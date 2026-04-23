import express from "express";
import { AppDataSource } from "./data-source";
import authRoutes from "./routes/auth.routes";
import bookRoutes from "./routes/book.routes";
const cors = require("cors");



const app = express();
const corsOptions= {
  origin: "http://localhost:5173", // your frontend URL
  methods: ["GET", "POST", "PUT", "DELETE","PATCH"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/books", bookRoutes);

AppDataSource.initialize().then(() => {
  app.listen(5001, () => {
    console.log("Server running on port 5001");
  });
});