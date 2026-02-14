const { Router } = require("express");
const router = Router();
const controllers = require("../controllers/inventoryControllers");

router.get("/", controllers.home);
router.get("/add", controllers.add);
router.get("/update", controllers.update);
router.get("/categories", controllers.displayCategory);
router.get("/delete", controllers.deleteRow);
router.post("/add", controllers.addPost);
router.post("/update", controllers.updatePost);
router.post('/delete', controllers.deletePost)

module.exports = router;
