import express from "express";
import cors from "cors";
import mahasiswaRoutes from "./routes/mahasiswa.routes";
import mahasiswaDbRoutes from "./routes/mahasiswa-db.route"; 

const app = express();

app.use(cors());
app.use(express.json());

// Middleware Logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "API Express CRUD berjalan" });
});

app.use("/api/mahasiswa", mahasiswaRoutes);
app.use("/api/db/mahasiswa", mahasiswaDbRoutes);

export default app;