const express = require("express");
const router = express.Router();
const studentController = require("../../contorller/studentController");

router.get("/:_id", studentController.getStudentById);
router.get("/", studentController.getAllStudents);
router.post("/", studentController.addStudent);
router.put("/:_id", studentController.updateStudent);
router.delete("/:_id", studentController.deleteStudent);

module.exports = router;
