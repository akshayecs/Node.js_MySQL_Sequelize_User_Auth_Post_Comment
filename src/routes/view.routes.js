const router = require("express").Router();
const viewController = require("../controllers/view.controller");

router.get("/check", viewController.getViewRaw);
router.get("/check-orm", viewController.getViewORM);

module.exports = router;
