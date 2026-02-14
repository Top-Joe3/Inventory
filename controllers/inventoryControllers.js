const queries = require("../db/queries");
const { body, validationResult, matchedData } = require("express-validator");

const validateInventoryAdd = [
  body("name").trim().notEmpty().withMessage("Drug name is required"),

  body("strength").trim().notEmpty().withMessage("Strength is required"),

  body("dosage_form").trim().notEmpty().withMessage("Dosage form is required"),

  body("quantity")
    .notEmpty()
    .withMessage("Quantity is required")
    .isInt({ min: 0 })
    .withMessage("Quantity must be a non-negative integer")
    .toInt(),

  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ min: 0 })
    .withMessage("Price must be positive")
    .toFloat(),

  body("therapeutic_class")
    .trim()
    .notEmpty()
    .withMessage("Therapeutic class is required"),
];

const validateInventoryUpdate = [
  body("name").optional({ checkFalsy: true }).trim(),

  body("strength").optional({ checkFalsy: true }).trim(),

  body("dosage_form").optional({ checkFalsy: true }).trim(),

  body("quantity")
    .optional({ checkFalsy: true })
    .isInt({ min: 0 })
    .withMessage("Quantity must be a non-negative integer")
    .toInt(),

  body("price")
    .optional({ checkFalsy: true })
    .isFloat({ min: 0 })
    .withMessage("Price must be positive")
    .toFloat(),

  body("therapeutic_class").optional({ checkFalsy: true }).trim(),
];

const validateId = body("id")
  .notEmpty()
  .withMessage("Row id is required")
  .isInt({ min: 0 })
  .withMessage("Quantity must be a non-negative integer")
  .toInt();

const validatePassword = body("password")
  .notEmpty()
  .withMessage("Password is required");

const home = async (req, res, next) => {
  try {
    const categories = await queries.category();
    const products = await queries.products();

    res.render("index", {
      title: "Inventory manager",
      categories,
      products,
      selectedCategory: "all_categories",
      view: "./partials/products.ejs",
    });
  } catch (err) {
    next(err);
  }
};

const add = async (req, res, next) => {
  try {
    const categories = await queries.category();
    const products = await queries.products();

    res.render("index", {
      title: "Inventory manager",
      categories,
      products,
      selectedCategory: "all_categories",
      error: [],
      view: "./partials/add.ejs",
    });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const categories = await queries.category();
    const products = await queries.products();

    res.render("index", {
      title: "Inventory manager",
      categories,
      products,
      selectedCategory: "all_categories",
      error: [],
      view: "./partials/update.ejs",
    });
  } catch (err) {
    next(err);
  }
};

const displayCategory = async (req, res, next) => {
  try {
    const categories = await queries.category();
    const input = req.query.categories;

    if (input === "all_categories") {
      return res.redirect("/");
    }

    const category = await queries.categorySelect(input);

    res.render("index", {
      title: "Inventory Manager",
      categories,
      category,
      selectedCategory: input,
      view: "./partials/category.ejs",
    });
  } catch (err) {
    next(err);
  }
};

const addPost = [
  validateInventoryAdd,
  async (req, res, next) => {
    try {
      const categories = await queries.category();
      const products = await queries.products();
      const errors = validationResult(req);
      const data = matchedData(req);
      if (!errors.isEmpty()) {
        return res.status(400).render("index", {
          title: "Inventory manager",
          categories,
          products,
          selectedCategory: "all_categories",
          error: errors.array(),
          view: "./partials/add.ejs",
        });
      }
      const fields = Object.values(data);
      await queries.insertField(fields);
      res.redirect("/");
    } catch (err) {
      next(err);
    }
  },
];

const updatePost = [
  validateId,
  validateInventoryUpdate,
  async (req, res, next) => {
    try {
      const categories = await queries.category();
      const products = await queries.products();
      const errors = validationResult(req);
      const data = matchedData(req);
      if (!errors.isEmpty()) {
        return res.status(400).render("index", {
          title: "Inventory manager",
          categories,
          products,
          selectedCategory: "all_categories",
          error: errors.array(),
          view: "./partials/update.ejs",
        });
      }
      const { id, ...fields } = data;

      for (const key in fields) {
        if (fields[key] === "") {
          delete fields[key];
        }
      }

      await queries.fieldUpdate(id, fields);
      res.redirect("/");
    } catch (err) {
      next(err);
    }
  },
];

const deleteRow = async (req, res, next) => {
  const categories = await queries.category();
  const products = await queries.products();
  res.render("index", {
    title: "Inventory manager",
    categories,
    products,
    selectedCategory: "all_categories",
    error: [],
    view: "./partials/delete.ejs",
  });
};

const deletePost = [
  validateId,
  validatePassword,
  async (req, res, next) => {
    try {
      const categories = await queries.category();
      const products = await queries.products();
      const errors = validationResult(req);
      const data = matchedData(req);
      if (!errors.isEmpty()) {
        return res.status(400).render("index", {
          title: "Inventory manager",
          categories,
          products,
          selectedCategory: "all_categories",
          error: errors.array(),
          view: "./partials/delete.ejs",
        });
      }
      const { id, password } = data;

      if (password !== process.env.ADMIN_PASSWORD) {
        return res.status(403).render("index", {
          title: "Inventory manager",
          categories,
          products,
          selectedCategory: "all_categories",
          error: [],
          view: "./partials/auth.ejs",
        });
      }

      await queries.deleteItem(id);
      res.redirect("/");
    } catch (err) {
      next(err);
    }
  },
];

module.exports = {
  home,
  add,
  update,
  displayCategory,
  updatePost,
  addPost,
  deleteRow,
  deletePost,
};
