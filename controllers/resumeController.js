const Resume = require("../models/Resume");

const uploadResume = async (
  req,
  res
) => {
  try {
    const resume =
      await Resume.create({
        candidate: req.user._id,
        fileName:
          req.file.originalname,
        fileUrl: req.file.path,
      });

    res.status(201).json(
      resume
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getMyResume = async (
  req,
  res
) => {
  const resume =
    await Resume.findOne({
      candidate: req.user._id,
    });

  res.json(resume);
};

module.exports = {
  uploadResume,
  getMyResume,
};