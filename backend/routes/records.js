const express = require("express");

const router = express.Router();

const controller =
    require("../controllers/recordController");

// Record Details (Specific route first)
router.get("/:objectName/:recordId", controller.getRecord);
router.patch("/:objectName/:recordId", controller.updateRecord);
// Record List
router.post("/:objectName", controller.createRecord);
router.get("/:objectName", controller.getRecords);
router.get("/objects/:objectName", controller.describeObject);

module.exports = router;