import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    telefone: {
      type: String,
      required: true,
      trim: true,
    },
   
    idade: {
      type: Number,
      required: true,
    },
    ativo: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    collection: "user",
    timestamps: true,
  }
);

export default mongoose.model("User", UserSchema);