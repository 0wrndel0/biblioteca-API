import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true,
      trim: true,
    },
    autor: {
      type: String,
      required: true,
      trim: true,
    },
    ano: {
      type: Number,
      required: true,
    },
    categoria: {
      type: String,
      required: true,
      trim: true,
    },
    quantidadeDisponivel: {
      type: Number,
      default: 0,
    },

    ativo: {
      type: Boolean,
      default: true,
    },
  },
  {
    collection: "Book",
    timestamps: true,
  }
);

export default mongoose.model("Book", BookSchema);
