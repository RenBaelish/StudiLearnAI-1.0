import { NextResponse } from 'next/server'

import pythonData from '@/lib/content/python-course'
import golangData from '@/lib/content/golang-course'
import javaData from '@/lib/content/java-course'
import cppData from '@/lib/content/cpp-course'

import type {
  CourseSection,
  CourseData,
  AssessmentData,
} from '@/lib/content/python-course'

interface StudyPlanItem {
  minggu: number
  hari: string
  tanggal: string
  waktu: string
  judul: string
  materi: string
  keterangan: string
  metode: string[]
  tips: string[]
  url: string
}

const getStudyTime = (tipeUser: string): string => {
  if (tipeUser === 'Pekerja' || tipeUser === 'Mahasiswa') {
    return '19:00 - 21:00'
  }
  return '16:00 - 18:00'
}

const getTotalDays = (durasi: string): number => {
  switch (durasi) {
    case '1 Minggu':
      return 7
    case '2 Minggu':
      return 14
    case '1 Bulan':
      return 30
    default:
      return 7
  }
}

const getDayName = (date: Date): string => {
  return date.toLocaleDateString('id-ID', { weekday: 'long' })
}

const getFormattedDate = (date: Date): string => {
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
}

const getRecommendations = (materi: string) => {
  const methods = [
    'Metode Pomodoro (25 mnt belajar, 5 mnt istirahat)',
    'Praktik Koding Langsung',
    'Tonton Video Tutorial Terkait',
    'Diskusi di Forum Online',
    'Baca Dokumentasi Resmi',
  ]
  let tips = [
    'Konsisten adalah kunci, 1 jam setiap hari lebih baik dari 7 jam di akhir pekan.',
    'Jangan takut error, \'debugging\' adalah 90% dari koding.',
    'Buat proyek mini untuk menerapkan apa yang Anda pelajari.',
  ]
  return { methods, tips }
}

/**
 * Fungsi inti yang membangun rencana belajar
 */
const generatePlan = (
  data: CourseData,
  durasi: string,
  tipeUser: string,
  materiName: string,
  langCode: string
): StudyPlanItem[] => {
  const plan: StudyPlanItem[] = []
  const today = new Date()
  const totalDays = getTotalDays(durasi)
  const studyTime = getStudyTime(tipeUser)
  const { methods, tips } = getRecommendations(materiName)

  const materials = data.materials
  const assessments = data.assessments

  const studyDays: Date[] = []
  for (let i = 0; i < totalDays; i++) {
    const currentDate = new Date(today.getTime() + i * 24 * 60 * 60 * 1000)
    const dayName = getDayName(currentDate)
    if (dayName !== 'Minggu') {
      studyDays.push(currentDate)
    }
  }

  const totalMaterials = materials.length
  const totalStudyDays = studyDays.length

  if (totalStudyDays === 0) return []

  let materialIndex = 0
  for (let i = 0; i < totalStudyDays; i++) {
    if (materialIndex >= totalMaterials) break

    const currentDate = studyDays[i]
    const weekNumber = Math.floor(i / 7) + 1
    const itemsPerDay = Math.ceil(totalMaterials / totalStudyDays)

    for (let j = 0; j < itemsPerDay; j++) {
      if (materialIndex >= totalMaterials) break
      const material = materials[materialIndex]
      plan.push({
        minggu: weekNumber,
        hari: getDayName(currentDate),
        tanggal: getFormattedDate(currentDate),
        waktu: studyTime,
        judul: material.title,
        materi: `Mempelajari materi: ${material.title}`,
        keterangan: 'Fokus pada pemahaman konsep dan coba kodenya.',
        metode: [methods[i % methods.length], methods[(i + 1) % methods.length]],
        tips: [tips[i % tips.length]],
        url: `/courses/${langCode}#${material.id}`,
      })
      materialIndex++
    }
  }

  const lastDate = studyDays[studyDays.length - 1] || new Date()

  const ujianAssessment = assessments.find((a: AssessmentData) => a.id.includes('ujian')) || assessments[1]

  plan.push({
    minggu: Math.floor(totalDays / 7),
    hari: "Sabtu",
    tanggal: getFormattedDate(lastDate),
    waktu: studyTime,
    judul: `Ujian & Latihan ${materiName}`,
    materi: `Mengerjakan soal latihan dan ujian akhir ${materiName}.`,
    keterangan: 'Uji pemahaman Anda pada semua materi yang telah dipelajari.',
    metode: ['Kuis Interaktif', 'Review Catatan'],
    tips: ['Kerjakan tanpa melihat materi terlebih dahulu.', 'Review jawaban yang salah.'],
    url: `/courses/${langCode}#${ujianAssessment.id}`,
  })

  return plan
}


export async function POST(request: Request) {
  try {
    const { materi, durasi, tipeUser } = await request.json()

    if (!materi || !durasi || !tipeUser) {
      return NextResponse.json(
        { error: 'Input materi, durasi, dan tipeUser wajib diisi.' },
        { status: 400 }
      )
    }

    let selectedData: CourseData
    let langCode: string

    switch (materi) {
      case 'Python':
        selectedData = pythonData as CourseData
        langCode = 'python'
        break
      case 'Golang':
        selectedData = golangData as CourseData
        langCode = 'golang'
        break
      case 'Java':
        selectedData = javaData as CourseData
        langCode = 'java'
        break
      case 'C++':
        selectedData = cppData as CourseData
        langCode = 'cpp'
        break
      default:
        return NextResponse.json(
          { error: 'Materi tidak valid. Pilih: Python, Golang, Java, C++' },
          { status: 400 }
        )
    }

    const plan = generatePlan(selectedData, durasi, tipeUser, materi, langCode)

    return NextResponse.json({ plan: plan })

  } catch (error) {
    console.error('Local generation error:', error)
    let errorMessage = 'Terjadi kesalahan internal saat membuat rencana.'
    if (error instanceof Error) {
      errorMessage = error.message
    }
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
