import { Router } from "express";
import * as c from "./book.controller.js";

const router = Router();

// POST routes
router.post("/collection/books", c.createCollection);
router.post("/collection/authors", c.createAuthor);
router.post("/collection/books/index", c.createBookIndex);
router.post("/collection/logs/capped", c.createCappedLogs);
router.post("/books", c.insertBook);
router.post("/books/batch", c.insertMany);

router.patch("/books/Future", c.updateFuture);

// GET routes
router.get("/books/title", c.findByTitle);
router.get("/books/year", c.findByYearRange);
router.get("/books/genre", c.findByGenre);
router.get("/books/skip-limit", c.skipLimit);
router.get("/books/year-integer", c.yearInteger);
router.get("/books/exclude-genres", c.excludeGenres);

// DELETE routes
router.delete("/books/before-year", c.deleteBeforeYear);

// Aggregation routes
router.get("/books/aggregate1", c.aggregate1);
router.get("/books/aggregate2", c.aggregate2);
router.get("/books/aggregate3", c.aggregate3);
router.get("/books/aggregate4", c.aggregate4);

// Logs
router.post("/logs", c.insertLog);

export default router;
