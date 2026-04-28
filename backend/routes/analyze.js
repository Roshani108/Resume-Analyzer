const express = require("express");
const multer = require("multer");
const axios = require("axios");
const router = express.Router();

let pdfParse;
try { pdfParse = require("pdf-parse/lib/pdf-parse.js"); }
catch (e) { pdfParse = require("pdf-parse"); }

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

// ─── REAL ATS ENGINE ───────────────────────────────────────────────
function extractKeywords(text) {
  const stopWords = new Set(["and","or","the","a","an","in","on","at","to","for","of","with","is","are","was","were","be","been","have","has","had","do","does","did","will","would","could","should","may","might","shall","can","need","must","that","this","these","those","from","by","as","it","its","we","you","our","your","their","they","he","she","i","me","my","us","not","but","if","then","so","up","out","about","into","through","during","before","after","above","below","between","each","more","also","when","where","who","which","how","what","any","all","both","few","some","such","no","nor","too","very","just","than","other","than"]);
  return text.toLowerCase()
    .replace(/[^\w\s+#]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 2 && !stopWords.has(w));
}

function realATSScore(resumeText, jobDescription) {
  const resumeWords = extractKeywords(resumeText);
  const jdWords = extractKeywords(jobDescription);
  const resumeSet = new Set(resumeWords);
  const jdSet = new Set(jdWords);

  // 1. Keyword match score
  const jdUnique = [...jdSet];
  const matched = jdUnique.filter(w => resumeSet.has(w));
  const missing = jdUnique.filter(w => !resumeSet.has(w) && w.length > 3);
  const keywordScore = Math.round((matched.length / Math.max(jdUnique.length, 1)) * 100);

  // 2. Section completeness score
  const sections = {
    hasEmail: /[\w.-]+@[\w.-]+\.\w+/.test(resumeText),
    hasPhone: /(\+?\d[\d\s\-().]{7,}\d)/.test(resumeText),
    hasLinkedIn: /linkedin\.com/i.test(resumeText),
    hasExperience: /experience|work history|employment/i.test(resumeText),
    hasEducation: /education|university|college|degree|bachelor|master|b\.tech|m\.tech|b\.e|m\.e/i.test(resumeText),
    hasSkills: /skills|technologies|tools|languages/i.test(resumeText),
    hasSummary: /summary|objective|profile|about/i.test(resumeText),
    hasProjects: /project|portfolio|built|developed|created/i.test(resumeText),
    hasCertifications: /certif|aws|google|microsoft|oracle|cisco/i.test(resumeText),
  };
  const sectionCount = Object.values(sections).filter(Boolean).length;
  const completenessScore = Math.round((sectionCount / 9) * 100);

  // 3. Formatting & alignment score — check the raw text
  const lines = resumeText.split('\n').filter(l => l.trim().length > 0);
  const formattingIssues = [];

  // Check date format consistency
  const dateFormats = {
    mmyyyy: (resumeText.match(/\b(0[1-9]|1[0-2])\/\d{4}\b/g) || []).length,
    monYYYY: (resumeText.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}\b/gi) || []).length,
    yyyy: (resumeText.match(/\b20\d{2}\s*[-–]\s*(20\d{2}|present|current)\b/gi) || []).length,
    yyyymm: (resumeText.match(/\b\d{4}[-/](0[1-9]|1[0-2])\b/g) || []).length,
  };
  const dateFormatCount = Object.values(dateFormats).filter(v => v > 0).length;
  if (dateFormatCount > 1) formattingIssues.push(`Inconsistent date formats detected — found ${dateFormatCount} different date styles (e.g. mixing "MM/YYYY", "Month YYYY", "YYYY-MM"). Standardize all dates to one format like "Jan 2023 – Mar 2024".`);

  // Check bullet consistency
  const bulletDash = (resumeText.match(/^[\s]*[-–—]\s+/gm) || []).length;
  const bulletDot = (resumeText.match(/^[\s]*[•●◦▪]\s+/gm) || []).length;
  const bulletStar = (resumeText.match(/^[\s]*[*]\s+/gm) || []).length;
  const bulletTypes = [bulletDash, bulletDot, bulletStar].filter(v => v > 0).length;
  if (bulletTypes > 1) formattingIssues.push(`Mixed bullet point styles found — using ${bulletTypes} different bullet types (dashes, dots, stars). Use only one consistent bullet style throughout.`);

  // Check section header consistency
  const allCapsHeaders = (resumeText.match(/^[A-Z][A-Z\s]{3,}$/gm) || []).length;
  const titleCaseHeaders = (resumeText.match(/^[A-Z][a-z]+(\s[A-Z][a-z]+)*$/gm) || []).length;
  if (allCapsHeaders > 0 && titleCaseHeaders > 2) formattingIssues.push(`Inconsistent section header capitalization — some headers are ALL CAPS while others are Title Case. Choose one style and apply it consistently.`);

  // Check for very long lines (may indicate alignment issues)
  const longLines = lines.filter(l => l.length > 120).length;
  if (longLines > 2) formattingIssues.push(`${longLines} lines exceed 120 characters — text may overflow or wrap incorrectly in ATS systems. Keep lines concise and within margins.`);

  // Check contact info position
  const firstFewLines = lines.slice(0, 5).join(' ');
  if (!/@/.test(firstFewLines) && !sections.hasEmail) formattingIssues.push(`Email address not found in header — ATS systems expect contact information at the very top of the resume.`);

  // Check for special characters that break ATS
  const specialChars = (resumeText.match(/[│┌┐└┘├┤┬┴┼═║╔╗╚╝]/g) || []).length;
  if (specialChars > 0) formattingIssues.push(`Table/box drawing characters detected (${specialChars} instances) — these break ATS parsing. Use plain text formatting instead.`);

  // Check spacing consistency
  const doubleSpaces = (resumeText.match(/  +/g) || []).length;
  if (doubleSpaces > 10) formattingIssues.push(`Excessive double/multiple spaces found (${doubleSpaces} instances) — this causes misalignment in ATS systems. Use single spaces consistently.`);

  // Check for missing action verbs in experience
  const actionVerbs = /\b(developed|built|designed|implemented|managed|led|created|improved|optimized|increased|reduced|achieved|delivered|launched|established|coordinated|analyzed|engineered|architected|automated)\b/i;
  if (sections.hasExperience && !actionVerbs.test(resumeText)) formattingIssues.push(`No strong action verbs found in experience section — ATS and recruiters look for verbs like "Developed", "Implemented", "Optimized". Rewrite bullet points with action verbs.`);

  if (formattingIssues.length === 0) formattingIssues.push("Good formatting — no major alignment or consistency issues detected. Minor improvements may still help visual appeal.");

  const formattingScore = Math.max(30, Math.round(100 - (formattingIssues.filter(i => !i.startsWith("Good")).length * 15)));

  // 4. Relevance score — title + seniority match
  const jdLower = jobDescription.toLowerCase();
  const resumeLower = resumeText.toLowerCase();
  const techTerms = matched.filter(w => w.length > 4).length;
  const relevanceScore = Math.min(100, Math.round((techTerms / Math.max(jdUnique.filter(w=>w.length>4).length, 1)) * 100) + (sections.hasExperience ? 10 : 0) + (sections.hasProjects ? 5 : 0));

  // 5. Final ATS score — weighted
  const finalScore = Math.round(
    (keywordScore * 0.40) +
    (completenessScore * 0.20) +
    (formattingScore * 0.20) +
    (Math.min(100, relevanceScore) * 0.20)
  );

  return {
    atsScore: Math.min(98, Math.max(12, finalScore)),
    scoreBreakdown: {
      keywordMatch: Math.min(100, keywordScore),
      relevance: Math.min(100, relevanceScore),
      formatting: formattingScore,
      completeness: completenessScore,
    },
    alignmentIssues: formattingIssues,
    presentKeywords: matched.filter(w => w.length > 3).slice(0, 20),
    missingKeywordsRaw: missing.slice(0, 30),
    sections,
  };
}
// ────────────────────────────────────────────────────────────────────

router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { jobDescription } = req.body;
    if (!req.file) return res.status(400).json({ error: "No resume file uploaded" });
    if (!jobDescription || jobDescription.trim().length < 20)
      return res.status(400).json({ error: "Job description is required" });

    let resumeText = "";
    try {
      const pdfData = await pdfParse(req.file.buffer);
      resumeText = pdfData.text;
    } catch (e) {
      return res.status(400).json({ error: "Could not read your PDF. Make sure it has selectable text." });
    }

    if (!resumeText || resumeText.trim().length < 30)
      return res.status(400).json({ error: "Resume appears empty or is a scanned image." });

    // Run real ATS engine first
    const atsResult = realATSScore(resumeText, jobDescription);
    console.log("Real ATS Score:", atsResult.atsScore, "| Keyword match:", atsResult.scoreBreakdown.keywordMatch + "%");

    const truncatedResume = resumeText.substring(0, 5000);
    const truncatedJD = jobDescription.substring(0, 2500);

    // Ask Groq only for qualitative feedback, improvements, roadmap
    const prompt = `You are a professional resume coach. The ATS score has already been calculated programmatically as ${atsResult.atsScore}/100.

RESUME:
${truncatedResume}

JOB DESCRIPTION:
${truncatedJD}

ALREADY CALCULATED:
- ATS Score: ${atsResult.atsScore}
- Keyword Match: ${atsResult.scoreBreakdown.keywordMatch}%
- Missing keywords: ${atsResult.missingKeywordsRaw.slice(0,15).join(", ")}
- Present keywords: ${atsResult.presentKeywords.slice(0,15).join(", ")}

Your job: provide the qualitative feedback. Return ONLY valid JSON, no markdown:
{
  "sectionFeedback": {
    "summary": "specific feedback on summary/objective",
    "experience": "specific feedback on work experience bullets and descriptions",
    "skills": "specific feedback on skills section",
    "education": "specific feedback on education section",
    "formatting": "specific feedback on formatting and visual structure"
  },
  "improvements": [
    "Specific improvement 1 with clear action",
    "Specific improvement 2 with clear action",
    "Specific improvement 3 with clear action",
    "Specific improvement 4 with clear action",
    "Specific improvement 5 with clear action",
    "Specific improvement 6 with clear action"
  ],
  "improvedBullets": [
    { "original": "exact weak bullet from resume", "improved": "stronger version with metrics and action verb" },
    { "original": "another exact weak bullet", "improved": "stronger rewritten version" },
    { "original": "third weak bullet", "improved": "stronger version" }
  ],
  "skillGaps": ["missing skill 1", "missing skill 2", "missing skill 3", "missing skill 4"],
  "learningRoadmap": [
    { "skill": "skill name", "resources": "Specific course on Coursera/Udemy/YouTube", "priority": "high" },
    { "skill": "skill name", "resources": "specific resource", "priority": "medium" },
    { "skill": "skill name", "resources": "specific resource", "priority": "low" }
  ],
  "extractedSkills": ["skill1", "skill2", "skill3", "skill4", "skill5", "skill6", "skill7", "skill8"],
  "overallFeedback": "3 honest sentences: what is strong, biggest weakness, single most important action to take right now."
}`;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2,
        max_tokens: 2500,
        response_format: { type: "json_object" },
      },
      {
        headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
        timeout: 30000,
      }
    );

    let aiResult;
    try {
      aiResult = JSON.parse(response.data.choices[0].message.content);
    } catch (e) {
      return res.status(500).json({ error: "AI returned invalid data. Please try again." });
    }

    // Merge real ATS scores with AI qualitative feedback
    const analysis = {
      atsScore: atsResult.atsScore,
      scoreBreakdown: atsResult.scoreBreakdown,
      alignmentIssues: atsResult.alignmentIssues,
      presentKeywords: atsResult.presentKeywords,
      missingKeywords: atsResult.missingKeywordsRaw.slice(0, 20),
      sectionFeedback: aiResult.sectionFeedback || {},
      improvements: aiResult.improvements || [],
      improvedBullets: aiResult.improvedBullets || [],
      skillGaps: aiResult.skillGaps || [],
      learningRoadmap: aiResult.learningRoadmap || [],
      extractedSkills: aiResult.extractedSkills || atsResult.presentKeywords.slice(0, 8),
      overallFeedback: aiResult.overallFeedback || "",
    };

    console.log("Final analysis sent. Score:", analysis.atsScore, "Alignment issues:", analysis.alignmentIssues.length);
    res.json({ success: true, analysis });

  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    if (error.response?.status === 401) return res.status(401).json({ error: "Invalid Groq API key." });
    if (error.response?.status === 429) return res.status(429).json({ error: "Rate limit hit. Wait a moment." });
    res.status(500).json({ error: "Analysis failed: " + (error.response?.data?.error?.message || error.message) });
  }
});

module.exports = router;