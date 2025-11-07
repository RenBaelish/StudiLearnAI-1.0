import { NextResponse } from "next/server";

import pythonData from "@/lib/content/python-course";
import golangData from "@/lib/content/golang-course";
import javaData from "@/lib/content/java-course";
import cppData from "@/lib/content/cpp-course";

import type {
  CourseData,
  StudyPlanItem,
  AssessmentData,
  CourseSection,
} from "@/lib/types";

const getStudyTime = (userType: string): string => {
  if (userType === "Professional") {
    return "19:00 - 21:00";
  }
  return "16:00 - 18:00";
};

const getTotalDays = (duration: string): number => {
  switch (duration) {
    case "1 Week":
      return 7;
    case "2 Weeks":
      return 14;
    case "1 Month":
      return 30;
    default:
      return 7;
  }
};

const getDayName = (date: Date): string => {
  return date.toLocaleDateString("en-US", { weekday: "long" });
};

const getFormattedDate = (date: Date): string => {
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short" });
};

const generatePlan = (
  data: CourseData,
  duration: string,
  userType: string,
  subjectName: string,
  langCode: string,
  startDate: string | undefined,
  startWeek: number | undefined
): StudyPlanItem[] => {
  const plan: StudyPlanItem[] = [];
  const today = startDate ? new Date(startDate) : new Date();
  const baseWeek = startWeek ? startWeek - 1 : 0;

  const totalDays = getTotalDays(duration);
  const studyTime = getStudyTime(userType);
  const materials = data.materials as CourseSection[];
  const assessments = data.assessments;

  const studyDays: Date[] = [];
  for (let i = 0; i < totalDays; i++) {
    const currentDate = new Date(today.getTime() + i * 24 * 60 * 60 * 1000);
    studyDays.push(currentDate);
  }
  const totalMaterials = materials.length;
  const totalStudyDays = studyDays.length;
  if (totalStudyDays === 0) return [];
  let materialIndex = 0;
  const itemsPerDay = Math.ceil(totalMaterials / totalStudyDays);

  for (let i = 0; i < totalStudyDays; i++) {
    if (materialIndex >= totalMaterials) break;
    const currentDate = studyDays[i];
    const weekNumber = baseWeek + Math.floor(i / 7) + 1;

    for (let j = 0; j < itemsPerDay; j++) {
      if (materialIndex >= totalMaterials) break;

      const material = materials[materialIndex];
      plan.push({
        week: weekNumber,
        day: getDayName(currentDate),
        date: getFormattedDate(currentDate),
        time: studyTime,
        title: `${subjectName}: ${material.title}`,
        coreMaterial: `Learning ${subjectName} topic: ${material.title}`,
        description: "Focus on understanding the concept and trying the code.",
        methods: material.methods || ["Practice Coding"],
        tips: material.tips || ["Stay consistent."],
        url: `/courses/${langCode}#${material.id}`,
        isoDate: currentDate.toISOString(),
      });
      materialIndex++;
    }
  }

  const lastDate = studyDays[studyDays.length - 1] || new Date();
  const finalAssessment =
    assessments.find((a: AssessmentData) => a.id.includes("exam")) ||
    assessments[assessments.length - 1];

  if (finalAssessment) {
    plan.push({
      week: baseWeek + (Math.floor(totalDays / 7) || 1),
      day: getDayName(lastDate),
      date: getFormattedDate(lastDate),
      time: studyTime,
      title: `Final Quiz & Practice for ${subjectName}`,
      coreMaterial: `Completing ${subjectName} practice problems and final test.`,
      description: "Test your understanding of all the materials.",
      methods: ["Interactive Quiz", "Review Notes"],
      tips: ["Try to solve without looking at notes first."],
      url: `/courses/${langCode}#${finalAssessment.id}`,
      isoDate: lastDate.toISOString(),
    });
  }

  return plan;
};

export async function POST(request: Request) {
  try {
    const { subject, duration, userType, startDate, startWeek } = await request.json();

    if (!subject || !duration || !userType) {
      return NextResponse.json(
        { error: "Parameters 'subject', 'duration', and 'userType' are required." },
        { status: 400 }
      );
    }

    let selectedData: CourseData;
    let langCode: string;

    switch (subject) {
      case "Python":
        selectedData = pythonData as CourseData;
        langCode = "python";
        break;
      case "Golang":
        selectedData = golangData as CourseData;
        langCode = "golang";
        break;
      case "Java":
        selectedData = javaData as CourseData;
        langCode = "java";
        break;
      case "C++":
        selectedData = cppData as CourseData;
        langCode = "cpp";
        break;
      default:
        return NextResponse.json(
          { error: "Invalid subject. Choose from: Python, Golang, Java, C++" },
          { status: 400 }
        );
    }

    const plan = generatePlan(selectedData, duration, userType, subject, langCode, startDate, startWeek);

    return NextResponse.json({ plan: plan });

  } catch (error) {
    console.error('Local generation error:', error)
    let errorMessage = 'An internal error occurred while creating the plan.'
    if (error instanceof Error) {
      errorMessage = error.message
    }
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
