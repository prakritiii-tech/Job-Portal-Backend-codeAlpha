const Application =
  require("../models/Application");

const Job =
  require("../models/Job");

const applyJob = async (
  req,
  res
) => {
  try {
    const job =
      await Job.findById(
        req.params.jobId
      );

    if (!job) {
      return res.status(404).json({
        message: "Job Not Found",
      });
    }

    const alreadyApplied =
      await Application.findOne({
        candidate:
          req.user._id,
        job:
          req.params.jobId,
      });

    if (alreadyApplied) {
      return res.status(400).json({
        message:
          "Already Applied",
      });
    }

    const application =
      await Application.create({
        candidate:
          req.user._id,
        job:
          req.params.jobId,
      });

    res.status(201).json(
      application
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const myApplications =
  async (req, res) => {
    const applications =
      await Application.find({
        candidate:
          req.user._id,
      }).populate("job");

    res.json(applications);
  };

const applicantsForJob =
  async (req, res) => {
    const applicants =
      await Application.find({
        job: req.params.jobId,
      })
        .populate(
          "candidate",
          "name email"
        )
        .populate("job");

    res.json(applicants);
  };

const updateStatus =
  async (req, res) => {
    const application =
      await Application.findById(
        req.params.id
      );

    if (!application) {
      return res.status(404).json({
        message:
          "Application Not Found",
      });
    }

    application.status =
      req.body.status;

    await application.save();

    res.json(application);
  };

module.exports = {
  applyJob,
  myApplications,
  applicantsForJob,
  updateStatus,
};