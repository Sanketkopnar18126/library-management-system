import { Router } from "express";

import { authMiddleware } from "../middleware/auth.middleware";
import { roleMiddleware } from "../middleware/role.middleware";
import { validateDto } from "../middleware/validation.middleware";
import { BookDto } from "../dto/book.dto";
import { addBook, deleteBook, getBooks, updateBook, updateStatus } from "../controllers/book.controller";

const router = Router();

router.get("/", authMiddleware, getBooks);

router.post("/", authMiddleware, roleMiddleware("admin"), validateDto(BookDto), addBook);
router.put("/:id", authMiddleware, roleMiddleware("admin"), validateDto(BookDto), updateBook);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteBook);

router.patch("/:id/status", authMiddleware, (req, res, next) => {
  console.log("Route hit");
  next();
}, updateStatus);

export default router;