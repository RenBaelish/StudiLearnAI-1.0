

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


export interface CourseSection {
  id: string;
  title: string;
  methods: string[];
  tips: string[];
}


export interface AssessmentData {
    id: string;
    title: string;
    description: string;
}


export interface CourseData {
  materials: CourseSection[];
  assessments: AssessmentData[];
}
