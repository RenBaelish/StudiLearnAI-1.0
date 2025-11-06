"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ChevronDown, ChevronUp, Bot } from "lucide-react"
import {
  materiList,
  durasiOptions,
  tipeUserOptions,
  type StudyPlanItem,
} from "@/lib/fake-data"

export default function ChatbotPage() {
  const [materi, setMateri] = useState(materiList[0])
  const [durasi, setDurasi] = useState(durasiOptions[0])
  const [tipeUser, setTipeUser] = useState(tipeUserOptions[0])
  const [studyPlan, setStudyPlan] = useState<StudyPlanItem[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [expandedWeek, setExpandedWeek] = useState<number | null>(1)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!materi.trim()) {
      alert("Silakan pilih atau masukkan materi belajar")
      return
    }
    setLoading(true)
    setStudyPlan(null)
    setErrorMessage(null)
    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ materi, durasi, tipeUser }),
      })
      const result = await response.json()
      if (!response.ok || result.error) {
        const msg =
          result.error || "Gagal membuat rencana. Cek konsol untuk detail."
        setErrorMessage(msg)
        console.error("Chatbot API Response Error:", result)
        setLoading(false)
        return
      }
      setStudyPlan(result.plan as StudyPlanItem[])
      setExpandedWeek(1)
    } catch (error) {
      setErrorMessage("Terjadi kesalahan jaringan atau server.")
      console.error("Fetch Error:", error)
    }
    setLoading(false)
  }

  const groupedByWeek =
    studyPlan?.reduce(
      (acc, item) => {
        const weekNum = item.minggu || 1
        if (!acc[weekNum]) {
          acc[weekNum] = []
        }
        acc[weekNum].push(item)
        return acc
      },
      {} as Record<number, StudyPlanItem[]>
    ) || {}

  const weekNumbers = Object.keys(groupedByWeek)
    .map(Number)
    .sort((a, b) => a - b)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-h-screen flex flex-col">
      <div className="flex-1 mb-6 sm:mb-8">

        {errorMessage && (
          <div className="bg-red-900/50 border border-red-700 p-4 rounded-lg mb-4 text-red-300 text-sm">
            Error: {errorMessage}
          </div>
        )}

        {studyPlan ? (
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-card border border-border/40 rounded-lg p-4 sm:p-6 shadow-md">
              <h3 className="text-base sm:text-lg font-semibold text-purple-400 mb-2">
                📋 Rencana Belajar: {materi}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
                Durasi: <span className="font-medium">{durasi}</span> | Tipe User:{" "}
                <span className="font-medium">{tipeUser}</span>
              </p>

              <div className="space-y-2 sm:space-y-3">
                {weekNumbers.map((week) => (
                  <div
                    key={week}
                    className="border border-border/40 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() =>
                        setExpandedWeek(expandedWeek === week ? null : week)
                      }
                      className="w-full bg-muted/50 hover:bg-muted px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between transition-colors"
                    >
                      <div className="text-left">
                        <h4 className="text-sm sm:text-base font-semibold text-foreground">
                          Minggu {week}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {groupedByWeek[week].length} sesi pembelajaran
                        </p>
                      </div>
                      {expandedWeek === week ? (
                        <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground shrink-0" />
                      )}
                    </button>

                    {expandedWeek === week && (
                      <div className="bg-background/50 border-t border-border/40 divide-y divide-border/40">
                        {groupedByWeek[week].map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 sm:p-4 hover:bg-muted/20 transition-colors"
                          >
                            <div className="flex items-start justify-between gap-3 sm:gap-4 mb-3">
                              <div className="shrink-0 pt-0.5">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-600/20 flex items-center justify-center">
                                  <span className="text-xs font-semibold text-purple-400">
                                    {item.hari.substring(0, 3)}
                                  </span>
                                </div>
                              </div>

                              <div className="flex-1 min-w-0">
                                <Link
                                  href={item.url}
                                  className="text-xs sm:text-sm font-medium text-foreground truncate hover:text-purple-400 hover:underline transition-colors"
                                  target="_blank"
                                >
                                  {item.judul}
                                </Link>
                                <p className="text-xs text-muted-foreground">
                                  {item.waktu}
                                </p>
                              </div>

                              <div className="text-xs font-medium text-right text-foreground/70 whitespace-nowrap">
                                {item.hari}, {item.tanggal}
                              </div>
                            </div>

                            <div className="ml-10 sm:ml-12 space-y-2 sm:space-y-3">
                              <div>
                                <p className="text-xs sm:text-sm font-semibold text-purple-400">
                                  Materi Inti:
                                </p>
                                <p className="text-xs sm:text-sm text-foreground">
                                  {item.materi}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {item.keterangan}
                                </p>
                              </div>
                              {item.metode && item.metode.length > 0 && (
                                <div className="mt-2">
                                  <p className="text-xs font-semibold text-purple-400 mb-1">
                                    Metode Belajar:
                                  </p>
                                  <div className="flex flex-wrap gap-1 sm:gap-2">
                                    {item.metode.map((method, i) => (
                                      <span
                                        key={i}
                                        className="inline-block text-xs bg-purple-600/20 text-purple-300 px-2 sm:px-2.5 py-1 rounded-full"
                                      >
                                        {method}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                              {item.tips && item.tips.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-purple-400 mb-1">
                                    Tips & Trik:
                                  </p>
                                  <ul className="text-xs space-y-1 list-disc list-inside pl-2">
                                    {item.tips.map((tip, i) => (
                                      <li
                                        key={i}
                                        className="text-muted-foreground"
                                      >
                                        {tip}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center py-8 sm:py-12">
            <div className="text-muted-foreground mb-4">
              <Bot className="w-12 h-12 sm:w-16 sm:h-16 mx-auto opacity-30 mb-3 sm:mb-4 text-purple-600" />
              <p className="text-sm sm:text-lg">
                Mulai dengan mengisi form di bawah untuk membuat rencana belajar
                Anda
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto pt-6 sm:pt-8 border-t border-border/40 w-full">
        <div className="bg-card border border-border/40 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleGenerate()
            }}
            className="space-y-3 sm:space-y-4"
          >
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="col-span-1 sm:col-span-3">
                <label className="block text-xs sm:text-sm font-medium mb-2">
                  Pilih Materi Belajar
                </label>
                <Select value={materi} onValueChange={setMateri}>
                  <SelectTrigger className="bg-background border-border/40 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {materiList.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium mb-2">
                  Durasi Belajar
                </label>
                <Select value={durasi} onValueChange={setDurasi}>
                  <SelectTrigger className="bg-background border-border/40 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {durasiOptions.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium mb-2">
                  Tipe User
                </label>
                <Select value={tipeUser} onValueChange={setTipeUser}>
                  <SelectTrigger className="bg-background border-border/40 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {tipeUserOptions.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end pt-3 sm:pt-0 col-span-1 sm:col-span-1">
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 sm:px-6 gap-2 text-sm sm:text-base w-full sm:w-auto"
                >
                  {loading ? (
                    <>
                      <svg
                        className="w-4 h-4 animate-spin"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Generating...
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4 rotate-90"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.41,22.99 3.50612381,23.1 4.13399899,22.8429026 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13399899,1.16346272 C3.34915502,0.9 2.40734225,1.00636533 1.77946707,1.4776575 C0.994623095,2.10604706 0.837654326,3.0486314 1.15159189,3.99721575 L3.03521743,10.4382088 C3.03521743,10.5953061 3.19218622,10.7524035 3.50612381,10.7524035 L16.6915026,11.5378905 C16.6915026,11.5378905 17.1624089,11.5378905 17.1624089,12.0091827 C17.1624089,12.4804748 16.6915026,12.4744748 16.6915026,12.4744748 Z" />
                      </svg>
                      Generate
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
