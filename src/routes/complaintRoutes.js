const express = require("express");

const router = express.Router();

// Import controller
const {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  getFilteredComplaints,
  assignComplaint,
  getComplaintStats,
} = require("../controllers/complaintController");

// POST /api/complaints
router.post("/", createComplaint);

// GET /api/complaints
router.get("/", getAllComplaints);

// GET /api/complaints/filter
router.get("/filter", getFilteredComplaints);

// GET /api/complaints/stats
router.get("/stats", getComplaintStats);

// GET /api/complaints/:id
router.get("/:id", getComplaintById);

// PATCH /api/complaints/:id
router.patch("/:id", updateComplaint);

// DELETE /api/complaints/:id
router.delete("/:id", deleteComplaint);

// PATCH /api/complaints/:id/assign
router.patch("/:id/assign", assignComplaint);

module.exports = router;
