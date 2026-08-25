const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://127.0.0.1:8000/api";

export interface StudentProfile {
  id: string;
  roll_number: number;
  name: string;
  class_name: string;
  preferred_language: string;
  learning_level: string;
  avatar: string;
  voice_enabled: boolean;
  mastery: Record<string, number>;
  detected_misconceptions: string[];
  current_focus?: string;
  recent_improvement?: {
    concept: string;
    from_score: number;
    to_score: number;
    label: string;
  };
}

export interface ClassroomInsights {
  classroom_name: string;
  total_students: number;
  average_score: number;
  concept_mastery: Array<{
    concept: string;
    mastery: number;
    status: string;
  }>;
  error_type_distribution: Array<{
    name: string;
    count: number;
    percentage: number;
    color: string;
  }>;
  top_misconceptions: Array<{
    id: string;
    concept: string;
    name: string;
    affected_students_count: number;
    severity: string;
    sample_answers: string[];
    affected_students: Array<{
      id: string;
      name: string;
      answer: string;
      roll: number;
    }>;
    recommended_intervention: string;
  }>;
  recommended_action: string;
}

export interface LessonData {
  id: string;
  title: string;
  grade: number;
  subject: string;
  ocr_confidence: number;
  source_content: string;
  simplified_content: string;
  translated_content: string;
  local_example: string;
  audio_script: string;
  target_language: string;
  concepts: string[];
  visual_aid?: any;
  quiz_questions: Array<{
    question_text: string;
    concept: string;
    difficulty: string;
    expected_answer: string;
    options?: string[];
    rubric?: string;
  }>;
}

export interface AskKakshaResponse {
  understood_question: string;
  concept: string;
  simplified_explanation: string;
  visual_aid: {
    type: string;
    rows?: number;
    cols?: number;
    total?: number;
    item_icon?: string;
    row_label?: string;
    col_label?: string;
  };
  audio_narration_text: string;
  suggested_practice: {
    question_id: string;
    question_text: string;
    expected_answer: string;
    options: string[];
    hint: string;
  };
}

export interface ReassessResponse {
  is_correct: boolean;
  feedback: string;
  vernacular_feedback: string;
  previous_mastery: number;
  updated_mastery: number;
  mastery_jump: number;
  concept: string;
  next_question?: {
    question_id: string;
    question_text: string;
    expected_answer: string;
    options: string[];
  };
}

export const api = {
  async getClassroomInsights(classroomId: string = "class_3a"): Promise<ClassroomInsights> {
    try {
      const res = await fetch(`${API_BASE}/insights/${classroomId}`);
      if (!res.ok) throw new Error("Failed to fetch insights");
      return await res.json();
    } catch (e) {
      console.warn("Using offline fallback for classroom insights:", e);
      return {
        classroom_name: "Class 3-A",
        total_students: 40,
        average_score: 68.0,
        concept_mastery: [
          { concept: "Addition", mastery: 91, status: "Mastered" },
          { concept: "Subtraction", mastery: 84, status: "Proficient" },
          { concept: "Multiplication", mastery: 62, status: "Needs Attention" },
          { concept: "Division", mastery: 48, status: "Critical Gap" },
          { concept: "Fractions", mastery: 71, status: "Developing" },
          { concept: "Place Value", mastery: 88, status: "Mastered" },
          { concept: "Basic Geometry", mastery: 79, status: "Proficient" }
        ],
        error_type_distribution: [
          { name: "Multiplication Conceptual", count: 12, percentage: 30, color: "#EF4444" },
          { name: "Calculation Errors", count: 8, percentage: 20, color: "#F59E0B" },
          { name: "Question Interpretation", count: 5, percentage: 12.5, color: "#3B82F6" },
          { name: "Incomplete Reasoning", count: 4, percentage: 10, color: "#8B5CF6" },
          { name: "Correct Answers", count: 11, percentage: 27.5, color: "#10B981" }
        ],
        top_misconceptions: [
          {
            id: "misc_multiplication_operand_addition",
            concept: "Multiplication",
            name: "Treating multiplication as direct addition of operands (3 × 4 = 7)",
            affected_students_count: 12,
            severity: "high",
            sample_answers: ["3 × 4 = 7", "4 × 5 = 9", "2 × 6 = 8"],
            affected_students: [
              { id: "stud_1", name: "Rahul Kumar", answer: "7", roll: 1 },
              { id: "stud_2", name: "Sunita Murmu", answer: "7", roll: 4 },
              { id: "stud_3", name: "Karan Soren", answer: "7", roll: 7 },
              { id: "stud_4", name: "Meena Kumari", answer: "7", roll: 11 },
              { id: "stud_5", name: "Birsa Munda", answer: "9", roll: 14 },
              { id: "stud_6", name: "Deepak Oraon", answer: "7", roll: 18 },
              { id: "stud_7", name: "Anita Devi", answer: "8", roll: 22 },
              { id: "stud_8", name: "Ravi Hansda", answer: "7", roll: 25 },
              { id: "stud_9", name: "Pooja Besra", answer: "7", roll: 29 },
              { id: "stud_10", name: "Gopal Kisku", answer: "9", roll: 32 },
              { id: "stud_11", name: "Sanjay Marandi", answer: "7", roll: 36 },
              { id: "stud_12", name: "Rita Tudu", answer: "7", roll: 39 }
            ],
            recommended_intervention: "Conduct a 10-minute visual grouping intervention using physical beads/mangoes and repeated addition arrays."
          }
        ],
        recommended_action: "Conduct a 10-minute visual grouping intervention on multiplication and division before tomorrow's assessment."
      };
    }
  },

  async getStudentProfile(studentId: string = "stud_1"): Promise<StudentProfile> {
    try {
      const res = await fetch(`${API_BASE}/students/${studentId}/profile`);
      if (!res.ok) throw new Error("Failed to fetch profile");
      return await res.json();
    } catch (e) {
      return {
        id: "stud_1",
        roll_number: 1,
        name: "Rahul Kumar",
        class_name: "Class 3-A",
        preferred_language: "Hindi",
        learning_level: "Developing",
        avatar: "👦",
        voice_enabled: true,
        mastery: {
          addition: 91,
          subtraction: 84,
          multiplication: 48,
          division: 43,
          fractions: 71,
          place_value: 88,
          basic_geometry: 79
        },
        detected_misconceptions: [
          "Equal-grouping misconception in division",
          "Treating multiplication as direct addition of operands"
        ],
        current_focus: "division",
        recent_improvement: {
          concept: "multiplication",
          from_score: 43,
          to_score: 68,
          label: "43% → 68% after visual grouping practice"
        }
      };
    }
  },

  async listStudents(): Promise<any[]> {
    try {
      const res = await fetch(`${API_BASE}/students/`);
      if (!res.ok) throw new Error("Failed to list students");
      return await res.json();
    } catch (e) {
      return [
        { id: "stud_1", roll_number: 1, name: "Rahul Kumar", class_name: "Class 3-A", preferred_language: "Hindi", learning_level: "Developing", avatar: "👦", mastery: { division: 43, multiplication: 48, addition: 91 } },
        { id: "stud_2", roll_number: 2, name: "Priya Sharma", class_name: "Class 3-A", preferred_language: "Hindi", learning_level: "Proficient", avatar: "👧", mastery: { division: 78, multiplication: 85, addition: 95 } },
        { id: "stud_3", roll_number: 3, name: "Amit Patel", class_name: "Class 3-A", preferred_language: "Hindi", learning_level: "Proficient", avatar: "👦", mastery: { division: 65, multiplication: 70, addition: 90 } },
        { id: "stud_4", roll_number: 4, name: "Sunita Murmu", class_name: "Class 3-A", preferred_language: "Santhali", learning_level: "Developing", avatar: "👧", mastery: { division: 40, multiplication: 45, addition: 88 } }
      ];
    }
  },

  async uploadTextbook(file: File | null, targetLanguage: string = "Hindi"): Promise<LessonData> {
    const formData = new FormData();
    if (file) formData.append("file", file);
    formData.append("target_language", targetLanguage);

    try {
      const res = await fetch(`${API_BASE}/lessons/upload`, {
        method: "POST",
        body: formData
      });
      if (!res.ok) throw new Error("Failed to process textbook");
      return await res.json();
    } catch (e) {
      // Offline fallback pack
      return {
        id: "lesson_demo_offline",
        title: "पाठ ४: गुणा का जादू (गुणा: बार-बार जोड़ना)",
        grade: 3,
        subject: "Mathematics",
        ocr_confidence: 0.96,
        source_content: "गुणा का अर्थ है समान समूहों को बार-बार जोड़ना। ३ × ४ = ४ + ४ + ४ = १२।",
        simplified_content: "गुणा का मतलब है एक ही संख्या को बार-बार जोड़ना।",
        translated_content: "गुणा का मतलब है एक ही संख्या को बार-बार जोड़ना।",
        local_example: "एक किसान के पास 3 टोकरियाँ हैं। हर टोकरी में 4 मीठे आम हैं। कुल 4 + 4 + 4 = 12 आम हुए!",
        audio_script: "नमस्ते प्यारे बच्चे! गुणा बहुत आसान है। 3 टोकरियों में 4-4 आम मिलकर 12 बनता है।",
        target_language: targetLanguage,
        concepts: ["multiplication", "addition"],
        visual_aid: {
          type: "grouping_grid",
          rows: 3,
          cols: 4,
          item_icon: "🥭",
          label: "3 टोकरियाँ × 4 आम = 12 आम"
        },
        quiz_questions: [
          { question_text: "2 टोकरियों में 3-3 सेब हैं। कुल कितने सेब हैं? (2 × 3 = ?)", concept: "multiplication", difficulty: "beginner", expected_answer: "6", options: ["5", "6", "8", "9"] },
          { question_text: "3 × 4 का सही मान क्या होगा?", concept: "multiplication", difficulty: "guided", expected_answer: "12", options: ["7", "10", "12", "14"] },
          { question_text: "एक बिल्ली के 4 पैर होते हैं। 5 बिल्लियों के कुल कितने पैर होंगे?", concept: "multiplication", difficulty: "standard", expected_answer: "20", options: ["9", "16", "20", "24"] },
          { question_text: "सविता के पास 6 गमले हैं। हर गमले में 4 फूल खिले हैं। कुल फूल बताओ।", concept: "multiplication", difficulty: "application", expected_answer: "24", options: ["10", "20", "24", "28"] },
          { question_text: "रोहन ने कहा: '4 × 3 = 7'। रोहन ने क्या गलती की?", concept: "multiplication", difficulty: "misconception_check", expected_answer: "उसने गुणा की जगह जोड़ दिया", options: ["उसने गुणा की जगह जोड़ दिया", "उसने घटा दिया", "उसने भाग दिया"] }
        ]
      };
    }
  },

  async uploadAnswerSheet(studentId: string = "stud_1", file: File | null = null): Promise<any> {
    const formData = new FormData();
    formData.append("student_id", studentId);
    formData.append("classroom_id", "class_3a");
    formData.append("title", "Class 3 Math Diagnostic Assessment");
    if (file) formData.append("file", file);

    try {
      const res = await fetch(`${API_BASE}/assessments/upload-answer-sheet`, {
        method: "POST",
        body: formData
      });
      if (!res.ok) throw new Error("Failed to evaluate answer sheet");
      return await res.json();
    } catch (e) {
      return {
        assessment_id: "asmt_demo_1",
        student_id: studentId,
        title: "Class 3 Math Checkpoint: Multiplication & Division",
        total_marks: 4.0,
        obtained_marks: 2.0,
        percentage: 50.0,
        answers: [
          {
            id: "ans_1",
            question_id: "q_1",
            question_text: "3 × 4 = ?",
            expected_answer: "12",
            raw_text: "7",
            confidence: 0.94,
            score: 0.0,
            error_type: "conceptual",
            misconception_name: "Treating multiplication as direct addition of operands (3 × 4 = 7)",
            reasoning_summary: "Student computed 3 + 4 = 7 instead of interpreting 3 × 4 as 3 equal groups of 4 (12).",
            recommended_intervention: "Conduct a 10-minute visual grouping intervention with mangoes/beads.",
            needs_review: false
          },
          {
            id: "ans_2",
            question_id: "q_2",
            question_text: "12 ÷ 3 = ?",
            expected_answer: "4",
            raw_text: "5",
            confidence: 0.91,
            score: 0.0,
            error_type: "conceptual",
            misconception_name: "Equal Grouping Confusion (Unequal Shares)",
            reasoning_summary: "Student estimated without equal partition constraint.",
            recommended_intervention: "Demonstrate visual division blocks and verification by multiplication.",
            needs_review: false
          },
          {
            id: "ans_3",
            question_id: "q_3",
            question_text: "47 + 38 = ?",
            expected_answer: "85",
            raw_text: "85",
            confidence: 0.98,
            score: 1.0,
            error_type: "correct",
            reasoning_summary: "Correct addition with carry-over (7+8=15, 1+4+3=8).",
            needs_review: false
          },
          {
            id: "ans_4",
            question_id: "q_4",
            question_text: "52 - 27 = ?",
            expected_answer: "25",
            raw_text: "25",
            confidence: 0.97,
            score: 1.0,
            error_type: "correct",
            reasoning_summary: "Correct subtraction with regrouping.",
            needs_review: false
          }
        ]
      };
    }
  },

  async askKaksha(query: string, language: string = "Hindi"): Promise<AskKakshaResponse> {
    try {
      const res = await fetch(`${API_BASE}/practice/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: "stud_1",
          question_text: query,
          language: language
        })
      });
      if (!res.ok) throw new Error("Failed to ask Kaksha");
      return await res.json();
    } catch (e) {
      return {
        understood_question: query || "3 × 4 = 12 क्यों होता है?",
        concept: "multiplication",
        simplified_explanation: "जब आप 4 आमों को 3 बार जोड़ते हैं: 4 + 4 + 4, तो कुल 12 आम बनते हैं! इसीलिए 3 × 4 = 12 होता है, न कि 7!",
        visual_aid: {
          type: "grouping_grid",
          rows: 3,
          cols: 4,
          total: 12,
          item_icon: "🥭",
          row_label: "3 टोकरियाँ (3 Baskets)",
          col_label: "4 आम प्रति टोकरी (4 Mangoes each)"
        },
        audio_narration_text: "नमस्ते प्यारे बच्चे! 3 गुणा 4 का मतलब है 4 को 3 बार जोड़ना। 4 + 4 + 4 मिलकर 12 होता है।",
        suggested_practice: {
          question_id: "prac_adapt_1",
          question_text: "अब आपकी बारी! अगर 4 टोकरियों में 5-5 आम हैं, तो कुल कितने आम होंगे? (4 × 5 = ?)",
          expected_answer: "20",
          options: ["9", "20", "15", "25"],
          hint: "4 बार 5 को जोड़ें: 5 + 5 + 5 + 5 = 20"
        }
      };
    }
  },

  async submitPracticeAnswer(studentAnswer: string, concept: string = "multiplication"): Promise<ReassessResponse> {
    try {
      const res = await fetch(`${API_BASE}/practice/reassess`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: "stud_1",
          question_id: "prac_adapt_1",
          student_answer: studentAnswer,
          concept: concept
        })
      });
      if (!res.ok) throw new Error("Failed to reassess practice");
      return await res.json();
    } catch (e) {
      const isCorrect = studentAnswer === "20" || studentAnswer === "20 आम";
      return {
        is_correct: isCorrect,
        feedback: isCorrect
          ? "शाबाश! आपने बिल्कुल सही समझा! 4 टोकरियों में 5-5 आम मिलकर 20 आम होते हैं (4 × 5 = 20)!"
          : "एक बार फिर सोचें! 4 बार 5 को जोड़ें: 5 + 5 + 5 + 5 = 20।",
        vernacular_feedback: isCorrect ? "Superb! You understood grouping!" : "Try again with equal groups.",
        previous_mastery: 43.0,
        updated_mastery: isCorrect ? 68.0 : 38.0,
        mastery_jump: isCorrect ? 25.0 : -5.0,
        concept: concept
      };
    }
  },

  async generateWorksheet(studentIds: string[] = ["stud_1"], concept: string = "multiplication", targetLanguage: string = "Hindi") {
    try {
      const res = await fetch(`${API_BASE}/worksheets/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_ids: studentIds,
          concept: concept,
          target_language: targetLanguage
        })
      });
      if (!res.ok) throw new Error("Failed to generate worksheet");
      return await res.json();
    } catch (e) {
      console.warn("Using offline worksheet fallback:", e);
      return null;
    }
  }
};
