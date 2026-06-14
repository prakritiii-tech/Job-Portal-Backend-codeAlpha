const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    employer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    salary: {
      type: String,
    },

    jobType: {
      type: String,
      enum: [
        "Full-Time",
        "Part-Time",
        "Remote",
      ],
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.model("Job", jobSchema);