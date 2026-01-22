import * as service from "./book.service.js";

export const createCollection = async (_, res) => {
  await service.createBooksCollection();
  res.send("Books collection created");
};



export const createAuthor = async (req, res) => res.json(await service.createAuthor(req.body));
;

export const createBookIndex = async (req, res) =>
  res.json(await service.createBookIndex(req.body));


export const createCappedLogs = async (_, res) =>
  res.json(await service.createCappedLogs());

export const insertBook = async (req, res) =>
  res.json(await service.insertBook(req.body));

export const insertMany = async (req, res) =>
  res.json(await service.insertMany(req.body));

export const updateFuture = async (_, res) =>
  res.json(await service.updateFuture());

export const findByTitle = async (req, res) =>
  res.json(await service.findByTitle(req.query.title));

export const findByYearRange = async (req, res) =>
  res.json(await service.findByYearRange(
    +req.query.from,
    +req.query.to
  ));

export const findByGenre = async (req, res) =>
  res.json(await service.findByGenre(req.query.genre));

export const skipLimit = async (_, res) =>
  res.json(await service.skipLimit());

export const yearInteger = async (_, res) =>
  res.json(await service.yearInteger());

export const excludeGenres = async (_, res) =>
  res.json(await service.excludeGenres());

export const deleteBeforeYear = async (req, res) =>
  res.json(await service.deleteBeforeYear(+req.query.year));

export const aggregate1 = async (_, res) =>
  res.json(await service.aggregate1());

export const aggregate2 = async (_, res) =>
  res.json(await service.aggregate2());

export const aggregate3 = async (_, res) =>
  res.json(await service.aggregate3());

export const aggregate4 = async (_, res) =>
  res.json(await service.aggregate4());

export const insertLog = async (req, res) =>
  res.json(await service.insertLog(req.body));
