const router = require("express").Router();
const { JobApplication } = require("../models");

// GET /api/applications — every application
router.get("/", async (req, res) => {
  try {
    const applications = await JobApplication.findAll();
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/applications/:id — one application, 404 if it doesn't exist
router.get("/:id", async (req, res) => {
  try {
    const application = await JobApplication.findByPk(req.params.id);

    if (!application) {
      return res.status(404).json({ error: "Application not found" });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/applications — create one
router.post("/", async (req, res) => {
  try {
    const application = await JobApplication.create(req.body);
    res.status(201).json(application);
  } catch (error) {
    // Sequelize validation errors (blank company, bad status, etc.) land here as a 400.
    res.status(400).json({ error: error.message });
  }
});

// PATCH /api/applications/:id — update one
router.patch("/:id", async (req, res) => {
  try {
    const application = await JobApplication.findByPk(req.params.id);

    if (!application) {
      return res.status(404).json({ error: "Application not found" });
    }

    await application.update(req.body);
    res.json(application);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/applications/:id — remove one
router.delete("/:id", async (req, res) => {
  try {
    const application = await JobApplication.findByPk(req.params.id);

    if (!application) {
      return res.status(404).json({ error: "Application not found" });
    }

    await application.destroy();
    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
