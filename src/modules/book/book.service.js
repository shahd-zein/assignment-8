import Book from "../../DB/model/book.model.js";
import Log from "../../DB/model/log.model.js";
import Author from "../../DB/model/author.model.js";

import mongoose from "mongoose";


export const createBooksCollection = async () => {
  const db = mongoose.connection.db;
  const collections = await db.listCollections({ name: "books" }).toArray();
  if (!collections.length) {
    await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          required: ["title"],
          properties: { title: { bsonType: "string", minLength: 1 } }
        }
      }
    });
  }
  return "Books collection ready";
};

export const createBookIndex = async () => {
  return Book.collection.createIndex({ title: 1 });
};

export const createCappedLogs = async (size = 1048576) => {
  const db = mongoose.connection.db;
  const collections = await db.listCollections({ name: "logs" }).toArray();
  if (!collections.length) {
    await db.createCollection("logs", { capped: true, size });
  }
  return "Capped logs collection ready";
};

export const createAuthor = (data) => {
  const collection = mongoose.connection.db.collection("authors");
  return collection.insertOne(data);
};

export const insertBook = (data) => Book.create(data);
export const insertMany = (data) => Book.insertMany(data);
export const updateFuture = () =>
  Book.updateOne({ title: "Future" }, { year: 2022 });

export const findByTitle = (title) =>
  Book.findOne({ title });

export const findByYearRange = (from, to) =>
  Book.find({ year: { $gte: from, $lte: to } });

export const findByGenre = (genre) =>
  Book.find({ genres: genre });

export const skipLimit = () =>
  Book.find().sort({ year: -1 }).skip(2).limit(3);

export const yearInteger = () =>
  Book.find({ year: { $type: "int" } });

export const excludeGenres = () =>
  Book.find({ genres: { $nin: ["Horror", "Science Fiction"] } });

export const deleteBeforeYear = (year) =>
  Book.deleteMany({ year: { $lt: year } });

export const aggregate1 = () =>
  Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } }
  ]);

export const aggregate2 = () =>
  Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $project: { title: 1, author: 1, year: 1, _id: 0 } }
  ]);

export const aggregate3 = () =>
  Book.aggregate([{ $unwind: "$genres" }]);

export const aggregate4 = () =>
  Book.aggregate([
    {
      $lookup: {
        from: "logs",
        localField: "_id",
        foreignField: "bookId",
        as: "logs"
      }
    }
  ]);

export const insertLog = (data) => Log.create(data);
