import express from "express";
import BookController from "../controllers/BookController.js";

const router = express.Router();

router.post("/", BookController.createBook);
router.get("/", BookController.getAllBooks);

router.get("/available/count", BookController.getAvailableBooks);
router.get("/available", BookController.getAvailableBooks);
router.get("/search/:title", BookController.searchByTitle); 
router.get("/category/:category", BookController.getByCategory);

router.get("/:id", BookController.getBookById);
router.put("/:id", BookController.updateBook);
router.patch("/:id/deactivate", BookController.deactivateBook);

export default router;