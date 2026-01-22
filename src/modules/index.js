import { Router } from "express";
import bookRouter from "./book/index.js";

const router = Router();

router.use("/", bookRouter);

export default router;
