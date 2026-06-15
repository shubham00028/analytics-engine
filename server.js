import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Expense from "./models/Expense.js";
import { de } from "@faker-js/faker";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.get("/api/analytics", async (req, res) => {
  try {
    console.log("Incoming requst... asking AWS to do the math");
    const startTime = Date.now();

    const [categoryData, departmentData] = await Promise.all([
      Expense.aggregate([
        {
          $group: {
            _id: "$category",
            totalSpent: { $sum: "$amount" },
          },
        },
        {
          $sort: { totalSpent: -1 },
        },
      ]),

      Expense.aggregate([
        {
          $group: {
            _id: "$department",
            totalSpent: { $sum: "$amount" },
          },
        },
        {
          $sort: { totalSpent: -1 },
        },
      ]),
    ]);

    const executionTime = Date.now() - startTime;
    console.log(
      `Math complete! Processed 50,000 records in ${executionTime}ms`,
    );

    res.json({
      executionTime: executionTime,
      byCategory: categoryData,
      byDepartment: departmentData,
    });
  } catch (error) {
    console.error("Analytics Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Cloud Connected");
    app.listen(PORT, () => {
      console.log(`Analytics Engine running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.error(error));
