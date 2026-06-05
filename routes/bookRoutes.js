const express = require("express");

const router = express.Router();

const validate =
require("../middleware/validate");

const {
 getBooks,
 getBookById,
 createBook,
 updateBook,
 deleteBook,
 getStats,
 lowStock
}
=
require("../controllers/bookController");

router.get("/stats", getStats);

router.get("/low-stock", lowStock);

router.get("/", getBooks);

router.get("/:id", getBookById);

router.post("/", validate, createBook);

router.put("/:id", validate, updateBook);

router.delete("/:id", deleteBook);

module.exports = router;