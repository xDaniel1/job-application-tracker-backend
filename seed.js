const { db, JobApplication } = require("./models");

const applications = [
  {
    company: "Acme Corp",
    position: "Frontend Developer",
    status: "Saved",
    location: "Remote",
    dateApplied: "2026-07-20",
    jobLink: "https://acme.example.com/careers/123",
    notes: "Found through a friend, need to write a cover letter.",
  },
  {
    company: "Globex",
    position: "Backend Engineer",
    status: "Applied",
    location: "New York, NY",
    dateApplied: "2026-07-22",
  },
  {
    company: "Initech",
    position: "Full Stack Developer",
    status: "Interview",
    location: "Austin, TX",
    dateApplied: "2026-07-15",
    jobLink: "https://initech.example.com/jobs/456",
    notes: "First round scheduled for next week.",
  },
  {
    company: "Umbrella Inc",
    position: "Software Engineer",
    status: "Offer",
    location: "Chicago, IL",
    dateApplied: "2026-07-10",
    notes: "Offer received, deciding by Friday.",
  },
  {
    company: "Stark Industries",
    position: "Junior Developer",
    status: "Rejected",
    location: "Boston, MA",
    dateApplied: "2026-06-30",
  },
  {
    company: "Wayne Enterprises",
    position: "React Developer",
    status: "Closed",
    location: "Gotham, NJ",
    dateApplied: "2026-06-15",
    jobLink: "https://wayne.example.com/careers/789",
    notes: "Position was filled internally.",
  },
  {
    company: "Hooli",
    position: "Web Developer",
    status: "Applied",
  },
];

async function seed() {
  try {
    // force: true drops and recreates the table every run — only ever do this here
    await db.sync({ force: true });
    await JobApplication.bulkCreate(applications);
    console.log(`Seeded ${applications.length} job applications.`);
  } finally {
    await db.close();
  }
}

seed();
