import logging
from datetime import datetime
from typing import Dict, Any, List

logger = logging.getLogger(__name__)

class WorksheetService:
    """
    Generates differentiated remedial worksheets tailored to specific student misconceptions.
    Contains:
    - 3 Easy Questions
    - 2 Guided Questions
    - 2 Standard Questions
    - 1 Application Question
    - Vernacular visual hints
    """

    async def generate_worksheet(
        self,
        student_name: str,
        concept: str = "multiplication",
        misconception_name: str = "Treating multiplication as direct addition (3 × 4 = 7)",
        target_language: str = "Hindi"
    ) -> Dict[str, Any]:
        
        worksheet_id = f"ws_{concept}_{int(datetime.utcnow().timestamp())}"
        
        questions = [
            # 3 Easy questions
            {
                "tier": "Easy (Visual Grouping)",
                "type": "easy",
                "question": "1. 2 टोकरियों में 3-3 सेब हैं (चित्र देखें: 🍎🍎🍎 | 🍎🍎🍎)। कुल सेब = 3 + 3 = ____ (2 × 3 = ____)",
                "space_for_working": "_______"
            },
            {
                "tier": "Easy (Visual Grouping)",
                "type": "easy",
                "question": "2. 3 प्लेटों में 2-2 केले हैं (🍌🍌 | 🍌🍌 | 🍌🍌)। कुल केले = 2 + 2 + 2 = ____ (3 × 2 = ____)",
                "space_for_working": "_______"
            },
            {
                "tier": "Easy (Visual Grouping)",
                "type": "easy",
                "question": "3. 4 डिब्बों में 1-1 कंचा है। कुल कंचे = 1 + 1 + 1 + 1 = ____ (4 × 1 = ____)",
                "space_for_working": "_______"
            },
            # 2 Guided questions
            {
                "tier": "Guided (Repeated Addition Step)",
                "type": "guided",
                "question": "4. 3 × 4 को बार-बार जोड़कर हल करें: 4 + 4 + 4 = ____। (सावधानी: 3 + 4 नहीं करना है!)",
                "space_for_working": "_______"
            },
            {
                "tier": "Guided (Repeated Addition Step)",
                "type": "guided",
                "question": "5. 4 × 3 को बार-बार जोड़कर हल करें: 3 + 3 + 3 + 3 = ____।",
                "space_for_working": "_______"
            },
            # 2 Standard questions
            {
                "tier": "Standard (Calculations)",
                "type": "standard",
                "question": "6. मान ज्ञात कीजिए: 5 × 4 = ____",
                "space_for_working": "_______"
            },
            {
                "tier": "Standard (Calculations)",
                "type": "standard",
                "question": "7. मान ज्ञात कीजिए: 6 × 3 = ____",
                "space_for_working": "_______"
            },
            # 1 Application question
            {
                "tier": "Application (Real-life Word Problem)",
                "type": "application",
                "question": "8. मोहन के खेत में 4 क्यारियाँ हैं। प्रत्येक क्यारी में 5 गेंदे के फूल खिले हैं। मोहन के खेत में कुल कितने फूल हैं?",
                "space_for_working": "चरण 1: क्यारियों की संख्या = ____\nचरण 2: प्रति क्यारी फूल = ____\nकुल फूल = ____ × ____ = ____ फूल"
            }
        ]

        html_preview = f"""
<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<style>
  body {{ font-family: 'Segoe UI', Arial, sans-serif; padding: 24px; color: #1e293b; }}
  .header {{ border-bottom: 2px solid #0284c7; padding-bottom: 12px; margin-bottom: 16px; }}
  .title {{ font-size: 20px; font-weight: bold; color: #0f172a; margin: 0; }}
  .meta-grid {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 12px; font-size: 14px; background: #f8fafc; padding: 10px; border-radius: 6px; }}
  .misconception-box {{ background: #fef2f2; border-left: 4px solid #ef4444; padding: 10px; margin: 16px 0; border-radius: 4px; }}
  .section-title {{ font-weight: bold; color: #0369a1; margin-top: 16px; margin-bottom: 8px; font-size: 15px; text-transform: uppercase; }}
  .q-item {{ margin-bottom: 14px; padding-bottom: 8px; border-bottom: 1px dashed #cbd5e1; }}
  .q-num {{ font-weight: bold; }}
  .footer {{ margin-top: 24px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px; }}
</style>
</head>
<body>
  <div class="header">
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <h1 class="title">कक्षा ३ (Class 3) - विशेष उपचारात्मक कार्यपत्रक (Remedial Worksheet)</h1>
      <span style="font-weight: bold; color: #0284c7;">KAKSHA AI</span>
    </div>
    <div class="meta-grid">
      <div><strong>विद्यार्थी का नाम:</strong> {student_name}</div>
      <div><strong>कक्षा:</strong> ३-अ (Class 3-A)</div>
      <div><strong>विषय / संकल्पना:</strong> गणित - {concept.capitalize()}</div>
    </div>
  </div>

  <div class="misconception-box">
    <strong style="color: #991b1b;">⚠️ लक्षित भ्रांति (Diagnosed Misconception):</strong> {misconception_name}<br>
    <small style="color: #475569;">💡 <strong>शिक्षक निर्देश:</strong> छात्र को याद दिलाएँ कि गुणा का अर्थ "समान समूहों को बार-बार जोड़ना" है, संख्याओं को सीधा जोड़ना नहीं।</small>
  </div>

  <div class="section-title">भाग १: दृश्य समूह पहचान (Easy - 3 प्रश्न)</div>
  <div class="q-item">{questions[0]['question']}<br><small>उत्तर: ___________</small></div>
  <div class="q-item">{questions[1]['question']}<br><small>उत्तर: ___________</small></div>
  <div class="q-item">{questions[2]['question']}<br><small>उत्तर: ___________</small></div>

  <div class="section-title">भाग २: बार-बार जोड़ना चरण (Guided - 2 प्रश्न)</div>
  <div class="q-item">{questions[3]['question']}<br><small>हल: ______________________</small></div>
  <div class="q-item">{questions[4]['question']}<br><small>हल: ______________________</small></div>

  <div class="section-title">भाग ३: मानक अभ्यास (Standard - 2 प्रश्न)</div>
  <div class="q-item">{questions[5]['question']}</div>
  <div class="q-item">{questions[6]['question']}</div>

  <div class="section-title">भाग ४: दैनिक जीवन व्यावहारिक प्रश्न (Application - 1 प्रश्न)</div>
  <div class="q-item">{questions[7]['question']}<br><br><small>रफ कार्य एवं हल: __________________________________________________</small></div>

  <div class="footer">
    कक्षा एआई (KAKSHA AI) • निपुण भारत मिशन के तहत मातृभाषा-आधारित प्राथमिक शिक्षा उपकरण
  </div>
</body>
</html>
        """

        return {
            "worksheet_id": worksheet_id,
            "student_name": student_name,
            "concept": concept,
            "concept_name": "गुणा: बार-बार जोड़ना (Multiplication as Repeated Addition)",
            "detected_misconception": misconception_name,
            "concept_summary": "Multiplication is repeated addition of equal groups.",
            "questions": questions,
            "html_preview": html_preview,
            "generated_at": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")
        }

worksheet_service = WorksheetService()
