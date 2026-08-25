# KAKSHA AI — Architectural Specification

**"AI-Powered Vernacular Classroom Intelligence & Personalized Learning Platform"**  
*SIH26042: AI-Powered Vernacular Pedagogy and Real-Time Translation Tool for Mother-Tongue-Based Primary Education*

---

## 1. System Vision & Core Philosophy

Traditional educational assessment operates on a linear reductionist model:
$$\text{Student Answer} \longrightarrow \text{Correct / Wrong} \longrightarrow \text{Marks}$$

**KAKSHA AI** closes the loop on primary learning:
$$\text{Student Answer} \longrightarrow \text{Reasoning} \longrightarrow \text{Error Pattern} \longrightarrow \text{Misconception} \longrightarrow \text{Concept Gap} \longrightarrow \text{Mother-Tongue Explanation} \longrightarrow \text{Adaptive Practice} \longrightarrow \text{Reassessment} \longrightarrow \text{Updated Mastery}$$

---

## 2. Component Architecture

```mermaid
graph TD
    subgraph Frontend [Next.js 15+ Frontend]
        TP[Teacher Portal]
        SP[Student Portal]
        DEMO[Guided 2-3 Min Demo Bar]
        OFFLINE[IndexedDB / LocalStorage Sync Manager]
    end

    subgraph Backend [FastAPI Python 3.11+ Backend]
        API_LAYER[FastAPI Routers]
        MISC_ENGINE[Misconception & Diagnostic Engine]
        PED_ENGINE[Vernacular Pedagogy Engine]
        STUD_MODEL[Bayesian Mastery & Student Profile Service]
        VISION_SVC[Vision & Handwriting OCR Service]
        SPEECH_SVC[Indic Speech ASR/TTS Layer]
        WS_GEN[Differentiated Worksheet Generator]
    end

    subgraph Storage [Persistence Layer]
        DB[(SQLite / PostgreSQL DB)]
        KB[(Class 3 Math Curriculum KB)]
        CACHE[(Local Storage / S3)]
    end

    TP --> API_LAYER
    SP --> API_LAYER
    API_LAYER --> MISC_ENGINE
    API_LAYER --> PED_ENGINE
    API_LAYER --> STUD_MODEL
    API_LAYER --> VISION_SVC
    API_LAYER --> SPEECH_SVC
    API_LAYER --> WS_GEN
    MISC_ENGINE --> KB
    STUD_MODEL --> DB
```

---

## 3. Core Modules & Abstraction Layers

### A. Misconception Engine (`backend/app/services/misconception_service.py`)
- **Signature**: `diagnose_answer(question, expected_answer, student_answer, concept, rubric)`
- **Classifications**: `conceptual`, `procedural`, `calculation`, `interpretation`, `incomplete`, `careless`, `correct`, `unknown`
- **Safety**: Flagged for *Teacher Review Required* when confidence $< 0.75$.

### B. AI Provider Abstraction (`backend/app/ai/provider.py`)
- `AIProvider` base interface.
- `DeterministicFallbackAIProvider`: 100% offline, zero external API requirement, deterministic diagnostic rules for Class 3 Mathematics.
- `OpenAICompatibleAIProvider`: Connects to OpenAI, Azure, Gemini, or local Ollama instances.

### C. Vernacular Pedagogy Engine (`backend/app/services/pedagogy_service.py`)
- Takes textbook content $\rightarrow$ Extracts core concepts $\rightarrow$ Adapts vocabulary to 7-9 year old child level $\rightarrow$ Contextualizes with local rural analogies (e.g. mango baskets, marbles) $\rightarrow$ Generates 5-tier diagnostic quizzes.

### D. Offline-First & Sync Architecture
- Client-side IndexedDB cache maintains pre-rendered lessons, speech audio scripts, and student mastery profiles.
- Supports complete offline classroom deployment in rural/tribal areas with background batch syncing upon connectivity.
