import { NextResponse } from "next/server";

export async function GET() {
  const students = [
    { id: "stud_1", roll_number: 1, name: "Rahul Kumar", class_name: "Class 3-A", preferred_language: "Hindi", learning_level: "Developing", avatar: "👦", mastery: { division: 43, multiplication: 48, addition: 91, subtraction: 84, fractions: 71, place_value: 88, basic_geometry: 79 } },
    { id: "stud_2", roll_number: 2, name: "Priya Sharma", class_name: "Class 3-A", preferred_language: "Hindi", learning_level: "Proficient", avatar: "👧", mastery: { division: 78, multiplication: 85, addition: 95, subtraction: 88, fractions: 80, place_value: 92, basic_geometry: 84 } },
    { id: "stud_3", roll_number: 3, name: "Amit Patel", class_name: "Class 3-A", preferred_language: "Hindi", learning_level: "Proficient", avatar: "👦", mastery: { division: 65, multiplication: 70, addition: 90, subtraction: 82, fractions: 75, place_value: 85, basic_geometry: 80 } },
    { id: "stud_4", roll_number: 4, name: "Sunita Murmu", class_name: "Class 3-A", preferred_language: "Santhali", learning_level: "Developing", avatar: "👧", mastery: { division: 40, multiplication: 45, addition: 88, subtraction: 80, fractions: 68, place_value: 82, basic_geometry: 75 } },
    { id: "stud_5", roll_number: 5, name: "Karan Soren", class_name: "Class 3-A", preferred_language: "Mundari", learning_level: "Developing", avatar: "👦", mastery: { division: 42, multiplication: 46, addition: 89, subtraction: 81, fractions: 70, place_value: 84, basic_geometry: 76 } },
    { id: "stud_6", roll_number: 6, name: "Sneha Roy", class_name: "Class 3-A", preferred_language: "Bengali", learning_level: "Proficient", avatar: "👧", mastery: { division: 88, multiplication: 92, addition: 96, subtraction: 90, fractions: 85, place_value: 94, basic_geometry: 88 } },
    { id: "stud_7", roll_number: 7, name: "Birsa Munda", class_name: "Class 3-A", preferred_language: "Mundari", learning_level: "Developing", avatar: "👦", mastery: { division: 44, multiplication: 48, addition: 87, subtraction: 83, fractions: 69, place_value: 86, basic_geometry: 78 } }
  ];
  return NextResponse.json(students);
}
