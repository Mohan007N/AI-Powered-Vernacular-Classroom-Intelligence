import pytest
from backend.app.ai.provider import DeterministicFallbackAIProvider

@pytest.mark.asyncio
async def test_correct_multiplication():
    provider = DeterministicFallbackAIProvider()
    res = await provider.evaluate_answer(
        question="What is 3 × 4?",
        expected_answer="12",
        student_answer="12",
        concept="multiplication"
    )
    assert res["is_correct"] is True
    assert res["score"] == 1.0
    assert res["error_type"] == "correct"

@pytest.mark.asyncio
async def test_multiplication_operand_addition_misconception():
    provider = DeterministicFallbackAIProvider()
    res = await provider.evaluate_answer(
        question="What is 3 × 4?",
        expected_answer="12",
        student_answer="7",
        concept="multiplication"
    )
    assert res["is_correct"] is False
    assert res["score"] == 0.0
    assert res["error_type"] == "conceptual"
    assert "addition of operands" in res["misconception"].lower()
    assert res["confidence"] >= 0.90

@pytest.mark.asyncio
async def test_multiplication_one_group_fewer():
    provider = DeterministicFallbackAIProvider()
    res = await provider.evaluate_answer(
        question="What is 3 × 4?",
        expected_answer="12",
        student_answer="8",
        concept="multiplication"
    )
    assert res["is_correct"] is False
    assert res["error_type"] == "procedural"

@pytest.mark.asyncio
async def test_division_unequal_sharing_misconception():
    provider = DeterministicFallbackAIProvider()
    res = await provider.evaluate_answer(
        question="What is 12 ÷ 3?",
        expected_answer="4",
        student_answer="5",
        concept="division"
    )
    assert res["is_correct"] is False
    assert res["error_type"] == "conceptual"
    assert "division" in res["concept"]

@pytest.mark.asyncio
async def test_division_single_subtraction_misconception():
    provider = DeterministicFallbackAIProvider()
    res = await provider.evaluate_answer(
        question="What is 12 ÷ 3?",
        expected_answer="4",
        student_answer="9",
        concept="division"
    )
    assert res["is_correct"] is False
    assert res["error_type"] == "conceptual"
    assert "subtraction" in res["misconception"].lower() or "grouping" in res["misconception"].lower()

@pytest.mark.asyncio
async def test_addition_carry_omission():
    provider = DeterministicFallbackAIProvider()
    res = await provider.evaluate_answer(
        question="What is 47 + 38?",
        expected_answer="85",
        student_answer="75",
        concept="addition"
    )
    assert res["is_correct"] is False
    assert res["error_type"] == "procedural"
    assert "carry" in res["misconception"].lower()

@pytest.mark.asyncio
async def test_subtraction_smaller_from_larger():
    provider = DeterministicFallbackAIProvider()
    res = await provider.evaluate_answer(
        question="What is 52 - 27?",
        expected_answer="25",
        student_answer="35",
        concept="subtraction"
    )
    assert res["is_correct"] is False
    assert res["error_type"] == "conceptual"
    assert "smaller" in res["misconception"].lower() or "regrouping" in res["reasoning"].lower()

@pytest.mark.asyncio
async def test_fractions_denominator_misconception():
    provider = DeterministicFallbackAIProvider()
    res = await provider.evaluate_answer(
        question="What fraction of the roti did Ravi eat?",
        expected_answer="1/4",
        student_answer="4",
        concept="fractions"
    )
    assert res["is_correct"] is False
    assert res["error_type"] == "conceptual"

@pytest.mark.asyncio
async def test_low_confidence_triggers_review():
    provider = DeterministicFallbackAIProvider()
    res = await provider.evaluate_answer(
        question="What is 99 * 88?",
        expected_answer="8712",
        student_answer="999",
        concept="multiplication"
    )
    assert res["is_correct"] is False
    assert res["confidence"] < 0.75

@pytest.mark.asyncio
async def test_pedagogy_simplification_and_translation():
    provider = DeterministicFallbackAIProvider()
    res = await provider.simplify_and_translate(
        content="Multiplication represents repeated addition of identical quantities.",
        target_language="Hindi"
    )
    assert "बार-बार जोड़ना" in res["simplified_content"] or "बार-बार जोड़ना" in res["translated_content"]
    assert "visual_aid" in res
