const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const courseSchema = new Schema({
  courseTitle: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },
  paidCourse: {
    type: String,
    enum: ["yes", "no"],
    default: "",
    trim: true,
  },
  prerequisites: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },
  ],
});

courseSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret) {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    delete ret.prerequisites;
    return ret;
  },
});

module.exports = mongoose.model("Course", courseSchema);
