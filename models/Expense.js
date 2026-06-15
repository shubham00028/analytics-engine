import mongoose from "mongoose"

const expeseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Payroll', 'Marketing', 'Infrastructure', 'Software', 'Travel', 'Office']
    },
    department: {
        type: String,
        required: true,
        enum: ['Engineering', 'Sales', 'HR', 'Executive', 'Marketing']
    },
    date: {
        type: Date,
        required: true
    }
}, { timestamps: true })

export default mongoose.model('Expense', expeseSchema)