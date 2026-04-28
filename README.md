# AI Resume Analyzer & Smart Job Matcher

> An AI-powered platform that analyzes resumes, improves ATS compatibility, and recommends personalized job opportunities based on skill matching.

---

## Features

- **ATS Scoring** — Get a 0–100 score showing how well your resume matches a job
- **Keyword Analysis** — See missing and present keywords at a glance
- **AI Improvements** — Get rewritten bullet points and actionable suggestions
- **Skill Gap Analyzer** — Discover what skills to learn with a learning roadmap
- **Job Recommendations** — Live job listings matched to your skills with a match score

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React, react-dropzone, react-hot-toast |
| Backend | Node.js, Express |
| AI | OpenAI API (gpt-4o-mini) |
| PDF Parsing | pdf-parse |
| Job Data | Adzuna API |

---

## Local Setup

### 1. Clone and install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Add your API keys

In the `backend` folder, create a `.env` file:

```
OPENAI_API_KEY=your_openai_key_here
ADZUNA_APP_ID=your_adzuna_app_id_here
ADZUNA_APP_KEY=your_adzuna_app_key_here
PORT=5000
```

> ⚠️ Never commit this file to GitHub. It's already in .gitignore.

### 3. Run locally

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm start
```

Open **http://localhost:3000** in your browser.

---

## Deploy to Render (Free)

### Deploy the Backend

1. Push your project to GitHub
2. Go to **render.com** → New → Web Service
3. Connect your GitHub repo → select the `backend` folder
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Add environment variables:
   - `OPENAI_API_KEY`
   - `ADZUNA_APP_ID`
   - `ADZUNA_APP_KEY`
6. Click **Deploy** — copy your backend URL (e.g. `https://resume-analyzer-backend.onrender.com`)

### Deploy the Frontend

1. In Render → New → Static Site
2. Connect the same repo → select the `frontend` folder
3. Set:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `build`
4. Add environment variable:
   - `REACT_APP_API_URL` = your backend URL from above
5. Click **Deploy**

---

## Project Structure

```
ai-resume-analyzer/
├── backend/
│   ├── routes/
│   │   ├── analyze.js      # Resume analysis (OpenAI)
│   │   └── jobs.js         # Job search (Adzuna)
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── ATSScore.js
│   │   │   ├── SkillsPanel.js
│   │   │   ├── ImprovementsPanel.js
│   │   │   ├── SkillGapPanel.js
│   │   │   └── JobsPanel.js
│   │   ├── pages/
│   │   │   ├── UploadPage.js
│   │   │   └── ResultsPage.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

---

## Getting API Keys

### OpenAI
1. Go to platform.openai.com/signup
2. Create account → go to API Keys → Create new key
3. Add $5 credit at platform.openai.com/settings/billing

### Adzuna (Free — 1000 calls/month)
1. Go to developer.adzuna.com
2. Register → Create New Application
3. Copy your App ID and App Key

---

## Future Enhancements

- [ ] Auto job apply system
- [ ] Resume version history
- [ ] Interview question generator
- [ ] Chrome extension for LinkedIn
- [ ] Personalized learning roadmap with course links
