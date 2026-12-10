const express = require("express");
require("dotenv").config();

const supabase = require("./config/supabase");

const complaintRoutes = require("./routes/complaintRoutes");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CampusFix API is running",
  });
});

app.use("/api/complaints", complaintRoutes);

const PORT = process.env.PORT || 5000;

app.get("/db-check", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("complaints")
      .select("id")
      .limit(1);

    if (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Database connection failed",
      });
    }

    res.status(200).json({
      success: true,
      message: "Supabase database connected successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
