import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["project"] == "KAKSHA AI"
    assert "Understand the learner" in data["tagline"]

def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_classroom_insights():
    response = client.get("/api/insights/class_3a")
    assert response.status_code == 200
    data = response.json()
    assert data["classroom_name"] == "Class 3-A"
    assert data["total_students"] == 40
    assert len(data["concept_mastery"]) >= 5
    assert len(data["top_misconceptions"]) >= 1

def test_student_profile():
    # Trigger startup lifespan simulation
    with TestClient(app) as tc:
        response = tc.get("/api/students/stud_1/profile")
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "Rahul Kumar"
        assert "division" in data["mastery"]

def test_ask_kaksha_doubt():
    response = client.post("/api/practice/ask", json={
        "student_id": "stud_1",
        "question_text": "3 × 4 = 12 क्यों होता है?",
        "language": "Hindi"
    })
    assert response.status_code == 200
    data = response.json()
    assert "visual_aid" in data
    assert "suggested_practice" in data

def test_reassessment_and_mastery_jump():
    with TestClient(app) as tc:
        response = tc.post("/api/practice/reassess", json={
            "student_id": "stud_1",
            "question_id": "prac_adapt_1",
            "student_answer": "20",
            "concept": "multiplication"
        })
        assert response.status_code == 200
        data = response.json()
        assert data["is_correct"] is True
        assert data["updated_mastery"] > data["previous_mastery"]

def test_worksheet_generation():
    response = client.post("/api/worksheets/generate", json={
        "student_ids": ["stud_1"],
        "concept": "multiplication",
        "target_language": "Hindi"
    })
    assert response.status_code == 200
    data = response.json()
    assert len(data["questions"]) == 8
    assert "html_preview" in data
