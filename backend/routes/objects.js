const express = require("express");

const router = express.Router();

const controller = require("../controllers/objectController");

router.get("/", controller.getObjects);

router.get("/:objectName", controller.describeObject);

module.exports = router;