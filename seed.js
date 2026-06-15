import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import Expense from "./models/Expense.js";
import dotenv from "dotenv";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

const seedDatabase = async () => {
  try {
    console.log("🗑️ Clearing old data (if any) ....");
    await Expense.deleteMany();

    console.log("⏳ Generating 50,000 records in memory. Hold tight...");

    const expense = [];
    const categories = [
      "Payroll",
      "Marketing",
      "Infrastructure",
      "Software",
      "Travel",
      "Office",
    ];
    const department = ["Engineering", "Sales", "HR", "Executive", "Marketing"];

    for (let i = 0; i < 50000; i++) {
      expense.push({
        title: faker.commerce.productName(),
        amount: parseFloat(
          faker.finance.amount({ min: 10, max: 5000, dec: 2 }),
        ),
        category: faker.helpers.arrayElement(categories),
        department: faker.helpers.arrayElement(department),
        date: faker.date.past({ years: 2 }),
      });
    }

    console.log(
      "Pushing massive payload to MongoDB . This takes a few seconds....",
    );

    await Expense.insertMany(expense);

    console.log("Success! 50,000 records seccessfully seeded.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
};

seedDatabase();
