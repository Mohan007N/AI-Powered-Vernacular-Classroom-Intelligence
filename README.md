# 🎓 KAKSHA AI (कक्षा एआई)
### **AI-Powered Vernacular Classroom Intelligence & Personalized Learning Platform**
*SIH26042: AI-Powered Vernacular Pedagogy and Real-Time Translation Tool for Mother-Tongue-Based Primary Education*

---

> **Core Philosophy:**  
> *"Don't just grade the answer. Understand the learner."*

---

## 📌 1. Problem Statement & Background
In primary education across rural and tribal India, language barriers and superficial grading create hidden learning deficits:
- **Language Disconnect**: Students entering Grade 3 often speak regional vernaculars or tribal dialects (e.g., Santhali, Mundari, Kurukh, Sadri, regional dialects of Hindi, Tamil, Telugu, Odia), while standard textbooks use formal academic language.
- **Marks-Only Grading**: Traditional testing marks an answer as simply `0 / 1 (Wrong)`, ignoring the cognitive reason behind the error. A child writing `3 × 4 = 7` is mistakenly adding the operands rather than grouping items.
- **Teacher Bandwidth**: Multi-grade, single-teacher rural classrooms lack time to hand-craft differentiated remedial interventions for 40+ students.

---

## 💡 2. Solution: The KAKSHA Closed-Loop Learning System

KAKSHA closes the educational loop:

$$\text{ASSESS} \longrightarrow \text{UNDERSTAND} \longrightarrow \text{DIAGNOSE} \longrightarrow \text{TRANSLATE} \longrightarrow \text{EXPLAIN} \longrightarrow \text{PRACTICE} \longrightarrow \text{REASSESS} \longrightarrow \text{UPDATE PROFILE}$$

```mermaid
graph TD
    A[Teacher Uploads Textbook] --> B[Pedagogy & Vernacular Engine]
    B --> C[Vernacular Multilingual Lesson + Voice TTS]
    D[Teacher Uploads Handwritten Answer Sheets] --> E[Vision/OCR & Confidence Scoring]
    E --> F[Misconception & Error Classification Engine]
    F --> G[Classroom Error Clustering & Concept Heatmaps]
    F --> H[Student Knowledge Profile & Mastery Updates]
    G --> I[Remedial Differentiated Worksheets]
    H --> J[Student Portal: Ask Kaksha in Mother Tongue]
    J --> K[Adaptive Practice Questions]
    K --> L[Instant Reassessment & Mastery Score Update]
    L --> H
```

---

## 🚀 3. Core Capabilities & Technical Architecture

### 🔹 Primary MVP Domain: Class 3 Mathematics
Curriculum knowledge base aligned with **NIPUN Bharat & NCERT Foundational Numeracy**:
1. **Addition** (With regrouping / carry-over)
2. **Subtraction** (With borrowing / regrouping)
3. **Multiplication** (Repeated addition & equal groups)
4. **Division** (Fair sharing & equal partitions)
5. **Fractions** (Unit fractions $1/2, 1/3, 1/4$ and parts of a whole)
6. **Place Value** (Hundreds, Tens, Ones)
7. **Basic Geometry** (2D shapes, vertices, sides)

### 🔹 Indic Vernacular Pedagogy Engine
- **Multilingual Support**: Hindi, Tamil, Telugu, Bengali, Odia, Mundari (Tribal Dialect representation), Santhali.
- **Contextual Local Analogies**: Transforms abstract math concepts into local stories (e.g. *Farmer Mohan's 3 baskets with 4 mangoes each* or *Chapatis divided into 4 quarters*).
- **Speech Abstraction**: Native cadence voice narration (0.88x speed) and browser Speech Recognition.

### 🔹 Diagnostic Misconception Classification Engine
- Strict Pydantic-validated classification schema:
  - `error_type`: `conceptual`, `procedural`, `calculation`, `interpretation`, `incomplete`, `careless`, `correct`, `unknown`
  - Deep cognitive reasoning summary & recommended 10-minute classroom intervention.
  - Confidence scoring with automatic **Teacher Review Required** flag when confidence $< 0.75$.

---

## 🛠️ 4. Tech Stack

- **Frontend**: Next.js 14/15+ (App Router), TypeScript, Tailwind CSS, Lucide Icons, Recharts.
- **Backend**: Python 3.11+, FastAPI, SQLAlchemy (Async), Pydantic v2, pytest.
- **Database**: SQLite (default local zero-config fallback) / PostgreSQL (production).
- **AI Abstraction**: `AIProvider` supporting OpenAI-compatible APIs (Ollama, Azure, Gemini, OpenAI) + deterministic rule-based ML fallback with zero API key dependencies.
- **Deployment**: Docker, `docker-compose.yml`, `.env`.

---

## 📦 5. Project Directory Structure

```
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI entrypoint & middleware
│   │   ├── config.py                # Pydantic v2 settings
│   │   ├── database.py              # Async SQLAlchemy engine
│   │   ├── api/                     # REST API Routers
│   │   ├── models/                  # DB Models (Student, Lesson, Assessment, Answer...)
│   │   ├── schemas/                 # Pydantic validation schemas
│   │   ├── services/                # Pedagogy, Misconception, Vision, Speech services
│   │   ├── ai/                      # AI Providers & prompt templates
│   │   ├── curriculum/              # Class 3 Math Knowledge Base (JSON)
│   │   └── sample_data/             # Class 3-A seed data (40 students)
│   ├── tests/                       # 17 Unit & Integration test suite
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── app/                     # Next.js App Router (Teacher & Student portals)
│   │   ├── components/              # UI, Charts, AudioPlayer, VisualExplanation
│   │   ├── lib/                     # API client, Speech helpers, Offline cache
│   │   └── styles/                  # Tailwind & print styles
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── .env.example
├── ARCHITECTURE.md
├── DEMO_GUIDE.md
└── README.md
```

---

## ⚡ 6. Running Locally (Step-by-Step)

### Prerequisites
- Python 3.11+
- Node.js 18+ & npm
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/Mohan007N/AI-Powered-Vernacular-Classroom-Intelligence.git
cd AI-Powered-Vernacular-Classroom-Intelligence
```

### 2. Run the Backend
```bash
# Install backend dependencies
pip install -r backend/requirements.txt

# Start FastAPI server
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```
- Backend API Docs: `http://127.0.0.1:8000/docs`
- Health Check: `http://127.0.0.1:8000/api/health`

### 3. Run Backend Tests
```bash
python -m pytest backend/tests/ -v
# Verified 17/17 tests passing!
```

### 4. Run the Frontend
```bash
cd frontend
npm install
npm run dev
```
- Open your browser at: **`http://localhost:3000`**

---

## 🐳 7. Docker Deployment

To launch the full stack with a single command:
```bash
docker-compose up --build
```
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`

---

## 🎬 8. Guided Hackathon Demonstration (2-3 Minutes)

Use the built-in **"Hackathon Judge Tour Bar"** at the bottom of the screen to step through the entire flow:
1. **Teacher Dashboard**: View Class 3-A alert (*12/40 students share multiplication misconception*).
2. **Error Clustering**: Drill into misconception details, affected student roster, and recommended 10-minute intervention.
3. **Student Profile**: Inspect Rahul Kumar (Division: 43%, Multiplication: 48%, Addition: 91%).
4. **Textbook AI**: Upload textbook page $\rightarrow$ 6-step AI processing $\rightarrow$ Grade 3 simplification $\rightarrow$ Vernacular translation.
5. **Vernacular Lesson**: Rahul listens to mother tongue narration with visual mangoes grid.
6. **Ask Kaksha Voice**: Student asks *"Why 3 × 4 = 12?"* $\rightarrow$ AI responds with voice + visual array.
7. **Adaptive Practice**: Student answers challenge question ($4 \times 5 = 20$) $\rightarrow$ Live mastery jump from **43% ➔ 68%**!
8. **Remedial Worksheet**: 1-click generation of 4-tier customized PDF printable worksheet.

*(See [DEMO_GUIDE.md](DEMO_GUIDE.md) for full script)*

---

## ⚠️ 9. MVP Transparency & Limitations

- **Handwriting OCR**: Real-world rural handwriting variations are simulated with deterministic confidence scoring; production systems will integrate specialized Indic handwriting vision models.
- **Dialect Audio**: Browser SpeechSynthesis and server Indic TTS representations provide voice capabilities; Indic tribal speech models (Mundari, Santhali, Kurukh) are architected as pluggable providers.
- **Human-in-the-Loop**: All AI evaluations flag confidence $<0.75$ for teacher manual score override.

---

## 📄 10. License
MIT License • Built for Smart India Hackathon (SIH26042)
