import { NextResponse } from "next/server"
import pythonData from "@/lib/content/python-course"
import golangData from "@/lib/content/golang-course"
import javaData from "@/lib/content/java-course"
import cppData from "@/lib/content/cpp-course"
import type { CourseSection, AssessmentData, CourseData } from "@/lib/content/python-course"

export interface SearchResult {
  title: string
  url: string
  snippet: string
  course: string
}

const allData = [
  { course: "Python", langCode: "python", data: pythonData as CourseData },
  { course: "Golang", langCode: "golang", data: golangData as CourseData },
  { course: "Java", langCode: "java", data: javaData as CourseData },
  { course: "C++", langCode: "cpp", data: cppData as CourseData },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')

  if (!query) {
    return NextResponse.json(
      { error: "Query 'q' dibutuhkan" },
      { status: 400 }
    )
  }

  const results: SearchResult[] = []
  const lowerCaseQuery = query.toLowerCase()

  allData.forEach(({ course, langCode, data }) => {

    data.materials.forEach((material: CourseSection) => {
      let snippet = ""
      const titleMatch = material.title.toLowerCase().includes(lowerCaseQuery)

      material.content.forEach(block => {
        if (block.type === 'paragraph' && block.text.toLowerCase().includes(lowerCaseQuery)) {
          snippet = block.text
        }
      })

      if (titleMatch || snippet) {
        results.push({
          title: material.title,
          url: `/courses/${langCode}#${material.id}`,
          snippet: snippet || `Materi tentang ${material.title}`,
          course: course,
        })
      }
    })

  })

  return NextResponse.json({ results: results })
}
