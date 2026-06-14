const User =
  require("../models/User");

const Job =
  require("../models/Job");

const Application =
  require("../models/Application");

const getStats = async (
  req,
  res
) => {
  const totalUsers =
    await User.countDocuments();

  const totalJobs =
    await Job.countDocuments();

  const totalApplications =
    await Application.countDocuments();

  res.json({
    totalUsers,
    totalJobs,
    totalApplications,
  });
};

module.exports = {
  getStats,
};