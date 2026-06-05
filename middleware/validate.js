const { body, validationResult } = require("express-validator");

const bookValidation = [
  body("title")
    .isString()
    .isLength({ min: 2 }),

  body("author")
    .isString()
    .isLength({ min: 2 }),

  body("price")
    .isFloat({ min: 0 }),

  body("genre")
    .optional()
    .isString(),

  body("stock")
    .optional()
    .isInt({ min: 0 }),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validation Error",
        details: errors.array()
      });
    }

    next();
  }
];

module.exports = bookValidation;