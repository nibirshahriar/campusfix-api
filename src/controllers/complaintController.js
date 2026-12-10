const supabase = require("../config/supabase");

// Create a new complaint
const createComplaint = async (req, res) => {
  try {
    const { title, description, category, location, priority } = req.body;

    // Required field validation
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      typeof location !== "string" ||
      !location.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, description, category and location are required",
      });
    }

    // Allowed values
    const allowedCategories = [
      "electrical",
      "plumbing",
      "internet",
      "cleaning",
      "equipment",
      "other",
    ];

    const allowedPriorities = ["low", "medium", "high"];

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid complaint category",
      });
    }

    if (priority !== undefined && !allowedPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority",
      });
    }

    // Insert complaint into Supabase
    const { data, error } = await supabase
      .from("complaints")
      .insert({
        title: title.trim(),
        description: description.trim(),
        category,
        location: location.trim(),
        priority: priority || "medium",
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase Error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to create complaint",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Complaint created successfully",
      data,
    });
  } catch (error) {
    console.error("Server Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getAllComplaints = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.error(error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch complaints",
      });
    }

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch complaint",
      });
    }

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    const allowedFields = [
      "title",
      "description",
      "category",
      "location",
      "priority",
      "status",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided",
      });
    }

    const allowedCategories = [
      "electrical",
      "plumbing",
      "internet",
      "cleaning",
      "equipment",
      "other",
    ];

    const allowedPriorities = ["low", "medium", "high"];

    const allowedStatuses = ["pending", "in_progress", "resolved", "rejected"];

    if (
      updates.category !== undefined &&
      !allowedCategories.includes(updates.category)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid category",
      });
    }

    if (
      updates.priority !== undefined &&
      !allowedPriorities.includes(updates.priority)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority",
      });
    }

    if (
      updates.status !== undefined &&
      !allowedStatuses.includes(updates.status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    for (const field of ["title", "description", "location"]) {
      if (
        updates[field] !== undefined &&
        (typeof updates[field] !== "string" || !updates[field].trim())
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid ${field}`,
        });
      }

      if (typeof updates[field] === "string") {
        updates[field] = updates[field].trim();
      }
    }

    updates.updatedAt = new Date().toISOString();

    const { data, error } = await supabase
      .from("complaints")
      .update(updates)
      .eq("id", id)
      .select()
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to update complaint",
      });
    }

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Complaint updated successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("complaints")
      .delete()
      .eq("id", id)
      .select()
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete complaint",
      });
    }

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Complaint deleted successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getFilteredComplaints = async (req, res) => {
  try {
    const { category, priority, status, location } = req.query;

    const allowedCategories = [
      "electrical",
      "plumbing",
      "internet",
      "cleaning",
      "equipment",
      "other",
    ];

    const allowedPriorities = ["low", "medium", "high"];

    const allowedStatuses = ["pending", "in_progress", "resolved", "rejected"];

    if (category && !allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category",
      });
    }

    if (priority && !allowedPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority",
      });
    }

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    let query = supabase.from("complaints").select("*");

    if (category) {
      query = query.eq("category", category);
    }

    if (priority) {
      query = query.eq("priority", priority);
    }

    if (status) {
      query = query.eq("status", status);
    }

    if (location) {
      query = query.ilike("location", `%${location}%`);
    }

    const { data, error } = await query.order("createdAt", {
      ascending: false,
    });

    if (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to filter complaints",
      });
    }

    return res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const assignComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const { assignedTo } = req.body;

    if (typeof assignedTo !== "string" || !assignedTo.trim()) {
      return res.status(400).json({
        success: false,
        message: "assignedTo is required",
      });
    }

    const { data, error } = await supabase
      .from("complaints")
      .update({
        assignedTo: assignedTo.trim(),
        updatedAt: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to assign complaint",
      });
    }

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Complaint assigned successfully",
      data,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


const getComplaintStats = async (req, res) => {
  try {
    const statuses = ["pending", "in_progress", "resolved", "rejected"];

    // Get total complaint count
    const { count: total, error: totalError } = await supabase
      .from("complaints")
      .select("*", { count: "exact", head: true });

    if (totalError) throw totalError;

    // Get count for each status
    const results = await Promise.all(
      statuses.map((status) =>
        supabase
          .from("complaints")
          .select("*", { count: "exact", head: true })
          .eq("status", status),
      ),
    );

    const stats = {};

    statuses.forEach((status, index) => {
      if (results[index].error) {
        throw results[index].error;
      }

      stats[status] = results[index].count;
    });

    res.status(200).json({
      success: true,
      data: {
        totalComplaints: total,
        pending: stats.pending,
        inProgress: stats.in_progress,
        resolved: stats.resolved,
        rejected: stats.rejected,
      },
    });
  } catch (error) {
    console.error("Statistics Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch complaint statistics",
    });
  }
};


module.exports = {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  getFilteredComplaints,
  assignComplaint,
    getComplaintStats,
};
