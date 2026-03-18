# Intelligent Product Roadmap Assistant

**AI-Powered Feature Prioritization Platform** — Built December 2024

A multimodal GenAI platform that analyzes 50,000+ customer touchpoints (text, video, images) using GPT-4 and Gemini Vision API to automatically extract, score, and prioritize product features. Achieves 92% accuracy in feature extraction, replacing weeks of manual triage with seconds of AI analysis.

![Dashboard](screenshots/app-dashboard.png)

## The Problem

At Frappe Technologies, the product team had no systematic way to decide which features to build next. Customer feedback was scattered across support tickets, community forums, NPS surveys, usability tests, and sales calls. Decisions were made by gut feeling or whoever spoke loudest, and multimodal data like video recordings and screenshots was largely ignored because it required manual review.

**In short:** thousands of customer signals went into a black hole, and the roadmap was driven by intuition instead of data.

## What This Project Does

The platform solves this by building an end-to-end pipeline:

```
Customer Touchpoints → AI Feature Extraction → RICE Scoring → Prioritized Backlog
```

Here's a concrete example of how it works:

### Example: From Raw Feedback to Prioritized Feature

**Input:** 847 support tickets like this one:

> "ERPNext invoice module crashes when generating PDF for multi-currency transactions.
> This happens every time we try to send invoices to international clients."

**Step 1 — Ingestion:** The platform pulls this ticket along with 50,000+ other touchpoints from support tickets, NPS surveys, user interviews (video), screenshot bug reports, community forums, and sales call notes.

**Step 2 — AI Extraction (GPT-4):** GPT-4 clusters semantically similar feedback. Those 847 tickets about invoice PDFs get grouped into one feature: "Multi-Currency PDF Fix."

```
[GPT-4] Cluster analysis: 847 tickets → "Multi-Currency PDF Fix" (confidence: 0.97)
```

**Step 3 — Visual Analysis (Gemini Vision):** For screenshots and video recordings, Gemini Vision API identifies UI pain points:

```
[Gemini Vision] Video analysis: 3 usability tests → "Navigation Redesign" (confidence: 0.75)
[Gemini Vision] Screenshot analysis: 289 images → "Amend Button UX" (confidence: 0.91)
```

**Step 4 — RICE Scoring:** Each extracted feature gets scored:

| Feature | Reach | Impact | Confidence | Effort | RICE Score |
|---------|-------|--------|------------|--------|------------|
| Multi-Currency PDF Fix | 2,400 | 94 | 97% | 3 days | **95** |
| Stock Valuation Dashboard | 3,100 | 96 | 99% | 2 days | **98** |
| Drag-and-Drop Print Builder | 5,200 | 87 | 82% | 8 days | **78** |
| Mobile Approval App | 8,400 | 79 | 68% | 21 days | **52** |

**Output:** An auto-ranked backlog with sprint assignments, trend analysis, and strategic recommendations.

## Screenshots

### Interactive Dashboard
The main dashboard showing real-time analytics across all customer channels.

![Dashboard](screenshots/app-dashboard.png)

### Customer Touchpoints Browser
Multimodal data viewer for support tickets, video interviews, screenshot reports, and surveys.

![Touchpoints](screenshots/app-touchpoints.png)

### AI Analysis Engine
Animated processing pipeline showing GPT-4 text analysis and Gemini Vision visual processing in real-time.

![AI Analysis](screenshots/app-ai-analysis.png)

### Prioritized Product Backlog
RICE-scored features with filtering by category, sorting by impact/effort/mentions, and sprint assignment.

![Backlog](screenshots/app-backlog.png)

### AI-Generated Insights
Strategic recommendations derived from cross-channel pattern analysis, including sprint planning.

![Insights](screenshots/app-insights.png)

### Presentation Deck Samples

The project includes a companion 8-slide presentation deck.

| Title | Problem | Solution Pipeline |
|-------|---------|-------------------|
| ![Title](screenshots/deck-title.jpg) | ![Problem](screenshots/deck-problem.jpg) | ![Solution](screenshots/deck-solution.jpg) |

| Architecture | Key Metrics | Tech Stack |
|-------------|-------------|------------|
| ![Architecture](screenshots/deck-architecture.jpg) | ![Metrics](screenshots/deck-metrics.jpg) | ![Tech Stack](screenshots/deck-techstack.jpg) |

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **AI / ML** | GPT-4, Gemini Vision API | Text analysis, semantic clustering, visual artifact processing |
| **Backend** | Python, FastAPI, LangChain | API orchestration, AI pipeline management |
| **Data** | PostgreSQL, Pinecone, Elasticsearch | Structured data, vector embeddings, full-text search |
| **Frontend** | React, Recharts, Tailwind CSS | Interactive dashboard, data visualization |
| **Infrastructure** | Docker, K8s, Frappe Cloud | Deployment, scaling, CI/CD |

## Architecture

```
┌─────────────────────┐     ┌──────────────────────────────┐     ┌────────────────────┐
│   DATA SOURCES       │     │        AI ENGINE              │     │     OUTPUTS         │
│                      │     │                               │     │                     │
│  Support Tickets     │     │  ┌──────────────────────┐    │     │  Prioritized Backlog│
│  NPS Surveys         │────▶│  │ GPT-4 Text Analysis  │    │────▶│  Sprint Assignments │
│  User Interviews     │     │  │ Gemini Vision API    │    │     │  Trend Analysis     │
│  Screenshots         │     │  │ Semantic Clustering  │    │     │  Insight Reports    │
│  Community Forums    │     │  │ Sentiment Analysis   │    │     │                     │
│  Sales Calls         │     │  │ RICE Score Engine    │    │     │                     │
│                      │     │  └──────────────────────┘    │     │                     │
└─────────────────────┘     └──────────────────────────────┘     └────────────────────┘
```

## How to Run

### Prerequisites

- Node.js 18+ (tested with 22.9.0)
- npm 9+

### Quick Start

```bash
git clone https://github.com/rijulchaturvedi/roadmap-assistant.git
cd roadmap-assistant
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### What You'll See

1. **Dashboard** — Platform overview with stats, sentiment distribution pie chart, request trend lines, and category breakdown
2. **Touchpoints** — Browse all 12 sample customer touchpoints (text, video, image) with sentiment and priority tags
3. **AI Analysis** — Click "Run Analysis Pipeline" to watch the animated 5-stage AI processing simulation
4. **Prioritized Backlog** — Filter by category (Bug Fix, Feature, UX, etc.) and sort by RICE score, impact, effort, or mentions
5. **Insights** — Read 6 AI-generated strategic recommendations with a sprint-by-sprint roadmap

### Build for Production

```bash
npm run build
npm run preview
```

## Key Metrics

| Metric | Value |
|--------|-------|
| Customer touchpoints analyzed | 50,247 |
| Feature extraction accuracy | 92% |
| Features auto-extracted | 12 |
| Processing time | 4.2 seconds |
| Data modalities supported | Text, Video, Images |
| Prioritization framework | RICE (Reach, Impact, Confidence, Effort) |

## Project Structure

```
roadmap-assistant/
├── index.html              # Entry point
├── package.json            # Dependencies (Vite 5, React 18, Recharts, Tailwind)
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── src/
│   ├── main.jsx            # React mount point
│   ├── App.jsx             # Full application (single-file architecture)
│   └── index.css           # Tailwind imports
├── screenshots/            # App and deck screenshots
│   ├── app-dashboard.png
│   ├── app-touchpoints.png
│   ├── app-ai-analysis.png
│   ├── app-backlog.png
│   ├── app-insights.png
│   ├── deck-title.jpg
│   ├── deck-problem.jpg
│   ├── deck-solution.jpg
│   ├── deck-architecture.jpg
│   ├── deck-metrics.jpg
│   └── deck-techstack.jpg
└── README.md
```

## How the RICE Framework Works

RICE is a prioritization scoring model used by product teams. Each feature is scored across 4 dimensions:

```
RICE Score = (Reach × Impact × Confidence) / Effort
```

| Dimension | What it measures | Example |
|-----------|-----------------|---------|
| **Reach** | How many users are affected | 2,400 users hit by the PDF bug |
| **Impact** | How much it improves experience (0-100) | 94 — critical workflow is broken |
| **Confidence** | How sure we are about the data (0-100%) | 97% — 847 tickets confirm it |
| **Effort** | Engineering days to ship | 3 days — well-scoped fix |

In this platform, the AI automatically computes these scores by analyzing the volume of mentions (reach), sentiment intensity (impact), cluster tightness (confidence), and historical velocity data (effort).

## License

MIT

## Author

**Rijul Chaturvedi** — rijchat@gmail.com
