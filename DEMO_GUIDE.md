# 🎬 KAKSHA AI — 2-3 Minute Hackathon Demo Guide

Follow this continuous 8-step live demonstration script for hackathon judges and evaluators.

---

### ⏱️ STEP-BY-STEP JUDGE SCRIPT

#### **Step 1: Open Teacher Dashboard**
- **URL**: `http://localhost:3000/teacher/dashboard`
- **Key Observation**: Point to the **Top Diagnostic Alert**:
  > *"12 / 40 students in Class 3-A share a common multiplication misconception."*
- Show that the class average is 68%, but Division (48%) and Multiplication (62%) represent significant gaps.

#### **Step 2: Drill-down into Error Clustering**
- **URL**: `http://localhost:3000/teacher/class-insights`
- Click the card: **"Treating multiplication as direct addition of operands (3 × 4 = 7)"**.
- Show the 12 affected students (**Rahul Kumar, Sunita Murmu, Birsa Munda**, etc.).
- Highlight the **Recommended 10-Minute Pedagogical Intervention**: *"Use visual grouping arrays and mango baskets."*

#### **Step 3: Inspect Student Knowledge Profile (Rahul Kumar)**
- **URL**: `http://localhost:3000/teacher/students`
- Inspect **Rahul Kumar (Roll 1)**:
  - Addition: **91%** (Mastered)
  - Multiplication: **48%** (Developing)
  - Division: **43%** (Critical Gap)
- Explain: *"The system pinpoints the exact cognitive bottleneck rather than giving a flat test score."*

#### **Step 4: Textbook AI Upload & Vernacular Simplification**
- **URL**: `http://localhost:3000/teacher/textbook`
- Click **"Run AI Analysis"** (or upload an NCERT math page).
- Watch the 6-stage pipeline:
  1. *Extracting OCR content*
  2. *Identifying concept (Multiplication)*
  3. *Adapting language for Grade 3 (7-9 year old)*
  4. *Contextualizing with local rural story (Farmer Mohan & Mango Baskets)*
  5. *Translating into Vernacular (Hindi / Santhali / Mundari)*
  6. *Generating 5-Question Diagnostic Quiz*

#### **Step 5: Student Listens to Vernacular Lesson**
- **URL**: `http://localhost:3000/student/lesson`
- Switch to the Student Portal.
- Click **"Listen (सुनें 🔊)"** on the Audio Player.
- Show the interactive **Visual Mangoes Grid**: 3 baskets with 4 mangoes each ($4 + 4 + 4 = 12$).
- Change the language to **Tamil / Telugu / Bengali / Mundari / Santhali** to show instant on-the-fly vernacular adaptation.

#### **Step 6: Student Voice Interaction ("Ask Kaksha")**
- **URL**: `http://localhost:3000/student/ask`
- Click the large **Microphone Button** (or select prompt: *"3 × 4 = 12 क्यों होता है?"*).
- System responds with:
  - Real-time speech transcription
  - Spoken audio explanation in mother tongue
  - Visual animated grouping grid
  - Follow-up challenge prompt: *"If 4 baskets have 5 mangoes each, how many in total? (4 × 5 = ?)"*

#### **Step 7: Adaptive Practice & Live Reassessment**
- **URL**: `http://localhost:3000/student/practice`
- Rahul selects **"20"** and clicks **"उत्तर जमा करें (Submit)"**.
- Watch the **Instant Reassessment Engine**:
  - Live feedback in Hindi & English
  - **Mastery Score Jump**: **43% ➔ 68% (+25% Growth!)**
  - Click **"View Progress"** to see Rahul's new *Basket Grouping Badge* ($🥭$).

#### **Step 8: 1-Click Remedial Worksheet Generation**
- **URL**: `http://localhost:3000/teacher/worksheets`
- Switch back to Teacher portal.
- Select *Rahul Kumar* and click **"Generate Remedial Worksheet"**.
- View the 4-tier differentiated sheet:
  - **Tier 1 (Easy)**: 3 visual grouping count questions
  - **Tier 2 (Guided)**: 2 repeated addition step questions
  - **Tier 3 (Standard)**: 2 arithmetic calculation questions
  - **Tier 4 (Application)**: 1 marigold flowerbed contextual word problem
- Click **"Print / Save as PDF"** to preview print layout.

---

### 🌟 Judge Takeaway Statement
> *"Normal systems tell the teacher what score a child got. KAKSHA tells the teacher why the child got it wrong, what 12 other children made the same mistake, teaches the child in their mother tongue with visual analogies, and verifies mastery in real time."*
