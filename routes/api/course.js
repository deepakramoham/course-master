const express = require("express");
const router = express.Router();
const courseController = require("../../contorller/courseController");

router.get("/:_id", courseController.getCourseById);
router.get("/", courseController.getAllCourses);
router.post("/", courseController.addCourse);
router.put("/:_id", courseController.updateCourse);
router.delete("/:_id", courseController.deleteCourse);

module.exports = router;
