//import express
import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: "../.env" });

import express from "express";
import expenseRouter from "./routes/expense.route.js";
import userRouter from "./routes/user.route.js";
import { authMiddleware } from "./middlewares/auth.middleware.js";
import { notFount, errorHandler } from "./errors/error.js";
import connectDb from "./config/db.js";
import cors from "cors";
import authRouter from "./routes/auth.route.js";
import aiRouter from "./routes/ai.route.js";

// dotenv.config({
//   path: "../.env",
// });
const app = express();
const port = process.env.PORT || 8081;

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "https://expensefront1.netlify.app",
    ],
  })
);

//it will parse your json
app.use(express.json());
// routes
// example of middleware
app.get("/", (req, resp) => {
  console.log("this is my root url");
  resp.json({
    message: "Welcome to expense backend.",
  });
});

app.use("/api", authRouter);
//auth middleware
app.use(authMiddleware);

// these are routers
app.use("/api", expenseRouter);
app.use("/api", userRouter);
app.use("/api", aiRouter);

//error handle
app.use(notFount);
app.use(errorHandler);

connectDb();

//sever start
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
