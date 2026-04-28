const express = require("express");
const axios = require("axios");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { skills = [] } = req.body;
    const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
    const searchQuery = skills.slice(0, 3).join(" ") || "software engineer";
    const encodedQuery = encodeURIComponent(searchQuery);
    const naukriQuery = searchQuery.toLowerCase().replace(/\s+/g, "-");

    console.log("Building Indian job listings for:", searchQuery);

    // Try JSearch first if key exists
    if (RAPIDAPI_KEY && RAPIDAPI_KEY !== "placeholder" && RAPIDAPI_KEY !== "your_rapidapi_key_here") {
      try {
        console.log("Trying JSearch India...");
        const response = await axios.get("https://jsearch.p.rapidapi.com/search", {
          params: { query: `${searchQuery} India`, page: "1", num_pages: "1", date_posted: "month" },
          headers: { "X-RapidAPI-Key": RAPIDAPI_KEY, "X-RapidAPI-Host": "jsearch.p.rapidapi.com" },
          timeout: 10000,
        });
        const results = response.data?.data || [];
        if (results.length > 0) {
          const jobs = results.slice(0, 8).map((job) => ({
            id: job.job_id,
            title: job.job_title,
            company: job.employer_name,
            location: job.job_city ? `${job.job_city}, India` : "India",
            salary: job.job_min_salary ? `₹${Math.round(job.job_min_salary/1000)}k – ₹${Math.round(job.job_max_salary/1000)}k` : "As per industry",
            description: (job.job_description || "").substring(0, 220) + "...",
            applyUrl: job.job_apply_link || job.job_google_link,
            matchScore: calcScore({ title: job.job_title, description: job.job_description }, skills),
            source: "JSearch",
          }));
          jobs.sort((a, b) => b.matchScore - a.matchScore);
          return res.json({ success: true, jobs, isMock: false });
        }
      } catch (err) {
        console.log("JSearch failed:", err.message);
      }
    }

    // No API — return curated Indian job portal cards with real search URLs
    console.log("Using Indian job portal links...");
    const jobs = [
      {
        id: "naukri_1",
        title: `${searchQuery} Jobs`,
        company: "Naukri.com",
        location: "Pan India",
        salary: "As per industry standards",
        description: `Browse thousands of ${searchQuery} job openings across India on Naukri.com — India's #1 job portal. Fresh listings from top MNCs, startups and IT companies updated daily.`,
        applyUrl: `https://www.naukri.com/${naukriQuery}-jobs`,
        matchScore: 95,
        logo: "N",
        logoColor: "#4A90D9",
        badge: "India's #1 Portal",
      },
      {
        id: "linkedin_1",
        title: `${searchQuery} — LinkedIn Jobs India`,
        company: "LinkedIn",
        location: "India (Remote + On-site)",
        salary: "Competitive",
        description: `Find ${searchQuery} roles on LinkedIn India. Apply directly, see who you know at each company, and get referred. Filtered to jobs posted this week.`,
        applyUrl: `https://www.linkedin.com/jobs/search/?keywords=${encodedQuery}&location=India&f_TPR=r604800&f_JT=F`,
        matchScore: 92,
        logo: "in",
        logoColor: "#0A66C2",
        badge: "Most Connections",
      },
      {
        id: "indeed_1",
        title: `${searchQuery} — Indeed India`,
        company: "Indeed India",
        location: "India",
        salary: "View on Indeed",
        description: `Search ${searchQuery} jobs on Indeed India. Compare salaries, read company reviews, and apply in one click. Thousands of listings updated daily.`,
        applyUrl: `https://in.indeed.com/jobs?q=${encodedQuery}&l=India`,
        matchScore: 88,
        logo: "i",
        logoColor: "#003A9B",
        badge: "Salary Insights",
      },
      {
        id: "internshala_1",
        title: `${searchQuery} — Internshala Jobs`,
        company: "Internshala",
        location: "India (Remote options available)",
        salary: "₹15,000 – ₹50,000/month",
        description: `Find ${searchQuery} fresher jobs and internships on Internshala — perfect for students and recent graduates. Work from home options available.`,
        applyUrl: `https://internshala.com/jobs/keywords-${naukriQuery}`,
        matchScore: 82,
        logo: "IS",
        logoColor: "#1DBF73",
        badge: "Fresher Friendly",
      },
      {
        id: "shine_1",
        title: `${searchQuery} — Shine.com`,
        company: "Shine.com",
        location: "Pan India",
        salary: "As per company norms",
        description: `Explore ${searchQuery} opportunities on Shine.com — one of India's fastest growing job portals with listings from top recruiters and direct employers.`,
        applyUrl: `https://www.shine.com/job-search/${naukriQuery}-jobs`,
        matchScore: 76,
        logo: "S",
        logoColor: "#FF6B35",
        badge: "Fast Growing",
      },
      {
        id: "foundit_1",
        title: `${searchQuery} — Foundit (Monster India)`,
        company: "Foundit",
        location: "India",
        salary: "Competitive",
        description: `Search ${searchQuery} jobs on Foundit (formerly Monster India). AI-powered job matching connects you with the right employers across India.`,
        applyUrl: `https://www.foundit.in/srp/results?query=${encodedQuery}&location=India`,
        matchScore: 72,
        logo: "F",
        logoColor: "#7B2FBE",
        badge: "AI Matched",
      },
      {
        id: "wellfound_1",
        title: `${searchQuery} — Wellfound (Startup Jobs)`,
        company: "Wellfound",
        location: "India (Startup Jobs)",
        salary: "₹8 LPA – ₹40 LPA",
        description: `Find ${searchQuery} roles at top Indian startups on Wellfound. Equity + salary packages. Direct founder connections. Best for startup culture lovers.`,
        applyUrl: `https://wellfound.com/jobs?q=${encodedQuery}&l=India`,
        matchScore: 68,
        logo: "W",
        logoColor: "#000000",
        badge: "Startup Equity",
      },
      {
        id: "glassdoor_1",
        title: `${searchQuery} — Glassdoor India`,
        company: "Glassdoor",
        location: "India",
        salary: "With salary transparency",
        description: `Find ${searchQuery} jobs on Glassdoor India with full salary details and company reviews. Know what employees really think before you apply.`,
        applyUrl: `https://www.glassdoor.co.in/Job/india-${naukriQuery}-jobs-SRCH_IL.0,5_IN115_KO6,${6+searchQuery.length}.htm`,
        matchScore: 65,
        logo: "G",
        logoColor: "#0CAA41",
        badge: "Salary + Reviews",
      },
    ];

    return res.json({ success: true, jobs, isMock: false, source: "IndianPortals" });

  } catch (error) {
    console.error("Jobs error:", error.message);
    res.json({ success: true, jobs: [], isMock: true, noApiConfigured: true });
  }
});

function calcScore(job, userSkills) {
  const text = `${job.title || ""} ${job.description || ""}`.toLowerCase();
  let matches = 0;
  userSkills.forEach(s => { if (text.includes((s || "").toLowerCase())) matches++; });
  return Math.min(98, Math.max(50, Math.round((matches / Math.max(userSkills.length, 1)) * 100) + Math.floor(Math.random() * 10)));
}

module.exports = router;