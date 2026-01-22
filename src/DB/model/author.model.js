import mongoose from "mongoose";

const authorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  birthYear: Number,
  nationality: String
}, { collection: "authors" }); 

const Author = mongoose.model("Author", authorSchema);
export default Author;
