import mongoose from "mongoose";

const LoanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User",
      required: true,
    },
    bookId: {
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Book",
      required: true,
    },
    dataEmprestimo: {
      type: Date, 
      required: true,
    },
    dataDevolucao: {
      type: Date, 
      required: true,
    },
    status: {
      type: String,
      default: "ativo", 
    },
  },
  {
    collection: "Loan",
    timestamps: true,
  }
);

export default mongoose.model("Loan", LoanSchema);




