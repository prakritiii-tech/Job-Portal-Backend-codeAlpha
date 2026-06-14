const mongoose = require("mongoose");

const resumeSchema =
  new mongoose.Schema(
    {
      candidate: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
      },

      fileName: String,

      fileUrl: String,
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Resume",
  resumeSchema
);