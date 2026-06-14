const Job =
  require("../models/Job");

const createJob = async (
  req,
  res
) => {
  try {
    const job =
      await Job.create({
        ...req.body,
        employer: req.user._id,
      });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getJobs = async (
  req,
  res
) => {
  try {
    const filter = {};

    if (req.query.location) {
      filter.location =
        req.query.location;
    }

    if (req.query.jobType) {
      filter.jobType =
        req.query.jobType;
    }

    if (req.query.keyword) {
      filter.title = {
        $regex:
          req.query.keyword,
        $options: "i",
      };
    }

    const jobs =
      await Job.find(filter)
        .populate(
          "employer",
          "name email"
        );

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getJob = async (
  req,
  res
) => {
  const job =
    await Job.findById(
      req.params.id
    ).populate(
      "employer",
      "name email"
    );

  res.json(job);
};

const updateJob = async (
  req,
  res
) => {
  const job =
    await Job.findById(
      req.params.id
    );

  if (!job) {
    return res.status(404).json({
      message:
        "Job Not Found",
    });
  }

  Object.assign(job, req.body);

  await job.save();

  res.json(job);
};

const deleteJob = async (
  req,
  res
) => {
  const job =
    await Job.findById(
      req.params.id
    );

  if (!job) {
    return res.status(404).json({
      message:
        "Job Not Found",
    });
  }

  await job.deleteOne();

  res.json({
    message:
      "Job Deleted Successfully",
  });
};

module.exports = {
  createJob,
  getJobs,
  getJob,
  updateJob,
  deleteJob,
};