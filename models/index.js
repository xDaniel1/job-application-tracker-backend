const db = require("../db");
const JobApplication = require("./JobApplication");

// Just one model for now — this is where associations would go if a second table got added.
module.exports = { db, JobApplication };
