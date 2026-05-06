import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./Routes/UserRoutes.js";
import BookRoutes from "./Routes/BookRoutes.js";
import LoanRoutes from "./Routes/LoanRoutes.js";
import adminRoutes from './Routes/adminRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API da biblioteca esta funcionando" });
});

app.use("/users", userRoutes);
app.use("/book", BookRoutes);
app.use("/Loan", LoanRoutes);
app.use('/admin', adminRoutes);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(` Servidor rodando na porta: ${PORT}`);
    });
  } catch (error) {
    console.log(" Erro ao iniciar o servidor:", error.message);
  }
};

startServer();
