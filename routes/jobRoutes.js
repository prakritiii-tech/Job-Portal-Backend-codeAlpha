const express =
  require("express");

const router =
  express.Router();

const protect =
  require("../middleware/authMiddleware");

const employerOnly =
  require("../middleware/employeeMiddleware");

const {
  createJob,
  getJobs,
  getJob,
  updateJob,
  deleteJob,
} = require(
  "../controllers/jobController"
);

router.get("/", getJobs);

router.get("/:id", getJob);

router.post(
  "/",
  protect,
  employerOnly,
  createJob
);

router.put(
  "/:id",
  protect,
  employerOnly,
  updateJob
);

router.delete(
  "/:id",
  protect,
  employerOnly,
  deleteJob
);

module.exports = router;