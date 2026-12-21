# NIST CSF 2.0 self-assessment tool

Score an organisation against the [NIST Cybersecurity Framework (CSF) 2.0](https://www.nist.gov/cyberframework), see where the gaps are, and export a PDF report.

**[Open the live demo](https://adibansal1703.github.io/-nist-csf-assessment-tool/#demo)** (loads sample data for a made-up company)

![Gap analysis screen: 16 gaps found, with the current score, target score, severity and suggested action for each outcome](docs/gaps.png)

## What it does

- Lists all **106 outcomes** in CSF 2.0 (6 Functions, 22 Categories) in NIST's own wording. An automated test checks the list against the published framework.
- Records a current score, a target score and evidence notes for each outcome.
- Records a CSF Tier (1 to 4) for each Category.
- Labels the gap between current and target as high, medium or low.
- Exports a PDF report with a typed sign-off.
- Can suggest a score and a next step from your notes, using Google Gemini. This part is optional and needs the backend.

![Dashboard with a radar chart and a progress bar for each of the six CSF Functions](docs/dashboard.png)

## Limits

- The 0 to 100% scores are this tool's own scale. CSF 2.0 doesn't define maturity scores.
- The sign-off is typed text, not a digital signature.
- AI suggestions can be wrong, so a person should make the final call. Using them sends your notes to Google, so don't include confidential evidence.
- This is an aid for self-assessment, not an audit or a certification. It isn't affiliated with NIST.

## How it's built

| Part | Technology |
|---|---|
| Web app | React, TypeScript, Tailwind CSS, Recharts, React-PDF |
| Backend (optional) | Python, FastAPI, SQLAlchemy, SQLite |
| AI review (optional) | Google Gemini API |
| Checks and hosting | GitHub Actions, GitHub Pages |

The web app and the backend share one list of outcomes, [`backend/seed_data.json`](backend/seed_data.json). Your scores are saved in your browser, not on a server.

## Run it on your computer

The web app works on its own:

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173.

To add the backend and the AI review, copy `.env.example` to `.env`, put your Gemini API key in it, and run this in a second terminal:

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # on macOS or Linux: source venv/bin/activate
pip install -r requirements.txt
python seed.py
uvicorn main:app --reload --port 8000
```

If you ran an older version, delete `backend/nist_csf.db` before `python seed.py`, so the old list isn't kept.

To check the outcome list against CSF 2.0:

```bash
cd backend
python -m unittest
```

## Source

Outcome wording is from [NIST CSWP 29, The NIST Cybersecurity Framework (CSF) 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf), Appendix A (February 26, 2024).
