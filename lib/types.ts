
/**
 * Defines the structure for a single item in the generated study plan.
 */
export interface StudyPlanItem {
  week: number;
  day: string;
  date: string;
  time: string;
  title: string;
  coreMaterial: string;
  description: string;
  methods: string[];
  tips: string[];
  url: string;
  isoDate: string;
}

/**
 * Represents a single teaching section/material within a course.
 * !IMPORTANT: You must update your data files (e.g., python-course.ts)
 * to include 'methods' and 'tips' arrays in each material object.
 */
export interface CourseSection {
  id: string;
  title: string;
  methods: string[];
  tips: string[];
}

/**
 * Represents an assessment or quiz.
 */
export interface AssessmentData {
    id: string;
    title: string;
    description: string;
}

/**
 * Defines the complete structure for a course data file.
 */
export interface CourseData {
  materials: CourseSection[];
  assessments: AssessmentData[];
}
