const express =
  require("express");

const router =
  express.Router();

const protect =
  require("../middleware/authMiddleware");

const employerOnly =
  require("../middleware/employeeMiddleware");

const {
  applyJob,
  myApplications,
  applicantsForJob,
  updateStatus,
} = require(
  "../controllers/applicationController"
);

router.post(
  "/apply/:jobId",
  protect,
  applyJob
);

router.get(
  "/my",
  protect,
  myApplications
);

router.get(
  "/applicants/:jobId",
  protect,
  employerOnly,
  applicantsForJob
);

router.patch(
  "/status/:id",
  protect,
  employerOnly,
  updateStatus
);

module.exports = router;