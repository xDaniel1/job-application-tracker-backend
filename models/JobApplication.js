const { DataTypes } = require("sequelize");
const db = require("../db");

// tableName is set explicitly — without it Sequelize would create "JobApplications"
// instead of "job_applications", which is what the design doc calls for.
const JobApplication = db.define(
  "JobApplication",
  {
    company: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true }, // allowNull: false alone still lets "" through
    },
    position: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "Saved",
      validate: {
        isIn: [["Saved", "Applied", "Interview", "Offer", "Rejected", "Closed"]],
      },
    },
    location: {
      type: DataTypes.STRING,
    },
    dateApplied: {
      type: DataTypes.DATEONLY, // DATEONLY, not DATE — no timestamp/timezone to shift the day
    },
    jobLink: {
      type: DataTypes.TEXT,
    },
    notes: {
      type: DataTypes.TEXT,
    },
  },
  {
    tableName: "job_applications",
  }
);

module.exports = JobApplication;
