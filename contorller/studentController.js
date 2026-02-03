const Student = require("../model/Student");

const getStudentById = async (req, res) => {
  if (!req?.params?._id)
    return res.status(400).json({ message: "Student Id required" });

  const student = await Student.findOne({ _id: req.params._id })
    .populate("course")
    .exec();

  if (!student) {
    return res
      .status(400)
      .json({ message: `Student ID ${req.params._id} not found` });
  }
  res.json({ student });
};

const getAllStudents = async (req, res) => {
  const students = await Student.find().populate("course");
  if (!students) return res.status(204).json({ message: "No students found" });

  res.json(students);
};

const addStudent = async (req, res, next) => {
  if (!req?.body?.name) {
    return res.status(400).json({ message: "Student name is required" });
  }

  const { name, contact, education, timeSlots, prerequisites, course } =
    req.body;

  try {
    let student = await Student.create({
      name,
      contact,
      education,
      timeSlots,
      course,
      prerequisites: prerequisites?.length > 0 ? prerequisites : [],
    });

    student = await student.populate("course");

    res.status(201).json({
      success: true,
      message: "New student created successfully",
      student,
    });
  } catch (err) {
    next(err);
  }
};

const updateStudent = async (req, res, next) => {
  console.log(req?.params?._id);
  console.log(req.body);
  if (!req?.params?._id) {
    return res.status(400).json({ message: "Student Id is required" });
  }
  // const { name, contact, education, timeSlots, course } = req.body;

  try {
    // const student = await Student.findOne({ _id: req.params._id }).exec();

    // if (!student) {
    //   return res
    //     .status(204)
    //     .json({ message: `No student matches with id ${req.params?._id}` });
    // }
    // if (req.body.name) student.name = name;
    // if (req.body.contact) student.contact = contact;
    // if (req.body.education) student.education = education;
    // // if (req.body.prerequisites) student.prerequisites = prerequisites;
    // if (req.body.timeSlots) student.timeSlots = timeSlots;
    // if (req.body.course) student.course = course;
    // const updatedStudent = await student.save();

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params._id,
      { $set: req.body },
      { new: true },
    ).populate("course");

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      student: updatedStudent,
    });
  } catch (err) {
    next(err);
  }
};

const deleteStudent = async (req, res) => {
  if (!req?.params?._id) {
    return res.status(400).json({ message: "Student Id required" });
  }
  const student = await Student.findOne({ _id: req.params._id }).exec();

  if (!student) {
    return res
      .status(400)
      .json({ message: `Student Id ${req.params._id} not found` });
  }
  const result = await Student.deleteOne({ _id: req.params._id });
  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
    deletedId: req.params._id,
  });
};

module.exports = {
  getStudentById,
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
};
