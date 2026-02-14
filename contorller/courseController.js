const Course = require("../model/Course");
const Student = require("../model/Student");
const getCourseById = async (req, res) => {
  if (!req?.params?._id)
    return res.status(400).json({ message: "Student Id required" });

  const course = await Course.findOne({ _id: req.params._id })
    .populate("prerequisites")
    .exec();

  if (!course) {
    return res
      .status(400)
      .json({ message: `Course ID ${req.params._id} not found` });
  }
  res.json({ course });
};

const getAllCourses = async (req, res) => {
  const courses = await Course.find().populate("prerequisites");
  if (!courses) return res.status(204).json({ message: "No courses found" });

  res.json(courses);
};

const addCourse = async (req, res, next) => {
  if (!req?.body?.courseTitle) {
    return res.status(400).json({ message: "Course Title is required" });
  }

  const duplicate = await Course.findOne({
    courseTitle: req?.body?.courseTitle,
  }).exec();
  if (duplicate) return res.status(409).json({message:"Course already exists"});

  const { courseTitle, paidCourse, prerequisites } = req.body;
  try {
    const course = await Course.create({
      courseTitle,
      paidCourse,
      prerequisites: prerequisites?.length > 0 ? prerequisites : [],
    });

    const newCourse = await Course.findById(course._id).populate(
      "prerequisites",
    );
    res.status(201).json({
      success: true,
      message: "New Course created successfully",
      newCourse, // sending the newly created student
    });
  } catch (err) {
    next(err);
  }
};

const updateCourse = async (req, res, next) => {
  console.log(req?.params?._id);
  console.log(req.body);
  if (!req?.params?._id) {
    return res.status(400).json({ message: "Course Id is required" });
  }
  const { courseTitle, paidCourse, prerequisites } = req.body;

  try {
    const course = await Course.findOne({ _id: req.params._id }).exec();

    if (!course) {
      return res
        .status(204)
        .json({ message: `No course matches with id ${req.params?._id}` });
    }
    if (req.body.courseTitle) course.courseTitle = courseTitle;
    if (req.body.paidCourse) course.paidCourse = paidCourse;
    if (req.body.prerequisites) course.prerequisites = prerequisites;
    const updatedCourse = await course.save();

    const populatedCourse = await Course.findById(updatedCourse._id).populate(
      "prerequisites",
    );

    res.status(200).json({
      success: true,
      message: "course updated successfully",
      course: populatedCourse,
    });
  } catch (err) {
    next(err);
  }
};

const deleteCourse = async (req, res) => {
  if (!req?.params?._id) {
    return res.status(400).json({ message: "Student Id required" });
  }

  const course = await Course.findOne({ _id: req.params._id }).exec();

  if (!course) {
    return res
      .status(400)
      .json({ message: `Course Id ${req.params._id} not found` });
  }
  const isDependency = await Student.exists({
    course: req?.params?._id,
  });
  if (isDependency) {
    return res.status(400).json({
      message: "Course is used as a dependency. Remove dependencies first.",
    });
  }

  const result = await Course.deleteOne({ _id: req.params._id });
  res.status(200).json({
    success: true,
    message: "Course deleted successfully",
    deletedId: req.params._id,
  });
};

module.exports = {
  getCourseById,
  getAllCourses,
  addCourse,
  updateCourse,
  deleteCourse,
};
