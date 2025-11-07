"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDown, ChevronUp, Bot, Pencil, Download, RefreshCw } from "lucide-react";
import {
  subjectList,
  durationOptions,
  userTypeOptions,
  type StudyPlanItem,
} from "@/lib/fake-data";
import { EditStudyPlanModal } from "@/components/EditStudyPlanModal";

import jsPDF from "jspdf";

export default function StudyPlanPage() {
  const [subject, setSubject] = useState(subjectList[0]);
  const [duration, setDuration] = useState(durationOptions[0]);
  const [userType, setUserType] = useState(userTypeOptions[0]);

  const [studyPlan, setStudyPlan] = useState<StudyPlanItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedWeek, setExpandedWeek] = useState<number | null>(1);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<StudyPlanItem | null>(null);

  const handleGenerate = async () => {
    if (!subject.trim()) {
      alert("Please select a study subject");
      return;
    }
    setLoading(true);
    setErrorMessage(null);

    let apiBody: {
      subject: string;
      duration: string;
      userType: string;
      startDate?: string;
      startWeek?: number;
    } = { subject, duration, userType };

    if (studyPlan && studyPlan.length > 0) {
      const lastItem = studyPlan[studyPlan.length - 1];
      const lastDate = new Date(lastItem.isoDate);
      const nextDate = new Date(lastDate.getTime() + 1 * 24 * 60 * 60 * 1000);
      const nextWeek = lastItem.week + 1;

      apiBody.startDate = nextDate.toISOString();
      apiBody.startWeek = nextWeek;
    }

    try {
      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apiBody),
      });

      const result = await response.json();
      if (!response.ok || result.error) {
        const msg =
          result.error || "Failed to create plan. Check console for details.";
        setErrorMessage(msg);
        setLoading(false);
        return;
      }

      const newPlan = result.plan as StudyPlanItem[];
      setStudyPlan(prevPlan => (prevPlan ? [...prevPlan, ...newPlan] : newPlan));
      setExpandedWeek(newPlan[0].week);

    } catch (error) {
      setErrorMessage("A network or server error occurred.");
      console.error("Fetch Error:", error);
    }
    setLoading(false);
  };

  const handleSaveEdit = (updatedItem: StudyPlanItem) => {
    if (!studyPlan || !editingItem) return;

    const updatedPlan = studyPlan.map((item) => {
      if (item.isoDate === editingItem.isoDate && item.title === editingItem.title) {
        return updatedItem;
      }
      return item;
    });

    setStudyPlan(updatedPlan);
    setEditingItem(null);
  };

  const handleResetPlan = () => {
    setStudyPlan(null);
    setExpandedWeek(1);
    setErrorMessage(null);
  };

  const handleExportPDF = () => {
    if (!studyPlan || !groupedByWeek) {
      alert("Please generate a study plan first.");
      return;
    }

    const pdf = new jsPDF("p", "mm", "a4");
    const margin = 15;
    const pageWidth = pdf.internal.pageSize.getWidth();
    let yPos = 20;

    const addText = (text: string, size: number, style: "bold" | "normal", indent = 0) => {
      if (yPos > 270) {
        pdf.addPage();
        yPos = 20;
      }
      pdf.setFontSize(size);
      pdf.setFont("helvetica", style);
      pdf.text(text, margin + indent, yPos, {
        maxWidth: pageWidth - (margin * 2) - indent,
      });
      const textHeight = pdf.splitTextToSize(text, pageWidth - (margin * 2) - indent).length * (size * 0.35);
      yPos += textHeight + 3;
    };

    pdf.setFontSize(18);
    pdf.setFont("helvetica", "bold");
    pdf.text(`My Multi-Subject Study Plan`, pageWidth / 2, yPos, { align: "center" });
    yPos += 15;

    Object.keys(groupedByWeek).forEach(weekNum => {
      const weekItems = groupedByWeek[parseInt(weekNum)];
      const weekSubject = weekItems[0]?.title.split(":")[0] || "Plan";

      addText(`--- Week ${weekNum} - ${weekSubject} ---`, 14, "bold");
      yPos += 5;

      weekItems.forEach(item => {
        addText(item.title, 11, "bold");
        addText(`${item.day}, ${item.date} (${item.time})`, 9, "normal", 5);
        addText(`Topic: ${item.coreMaterial}`, 10, "normal", 5);

        addText("Methods:", 10, "bold", 5);
        item.methods.forEach(method => {
          addText(`- ${method}`, 9, "normal", 10);
        });

        addText("Tips:", 10, "bold", 5);
        item.tips.forEach(tip => {
          addText(`- ${tip}`, 9, "normal", 10);
        });

        yPos += 8;
      });
    });

    pdf.save("study-plan.pdf");
  };

  const groupedByWeek =
    studyPlan?.reduce(
      (acc, item) => {
        const weekNum = item.week || 1;
        if (!acc[weekNum]) {
          acc[weekNum] = [];
        }
        acc[weekNum].push(item);
        return acc;
      },
      {} as Record<number, StudyPlanItem[]>
    ) || {};

  const weekNumbers = Object.keys(groupedByWeek)
    .map(Number)
    .sort((a, b) => a - b);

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

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-purple-400 mb-2">
                    📋 My Aggregated Study Plan
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
                    Total Weeks: {weekNumbers.length}
                  </p>
                </div>
                <div className="flex gap-2 mb-4 sm:mb-0">
                  <Button variant="destructive" size="sm" onClick={handleResetPlan}>
                    <RefreshCw size={14} className="mr-2" />
                    Reset Plan
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleExportPDF}
                    className="hover:bg-muted hover:text-foreground"
                  >
                    <Download size={14} className="mr-2" />
                    Export PDF
                  </Button>
                </div>
              </div>

              <div className="space-y-2 sm:space-y-3">
                {weekNumbers.map((week) => {
                  const weekItems = groupedByWeek[week];
                  const weekSubject = weekItems[0]?.title.split(":")[0] || "";

                  return (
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
                            Week {week} {weekSubject && `- ${weekSubject}`}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {weekItems.length} learning sessions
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
                          {weekItems.map((item, idx) => (
                            <div
                              key={item.isoDate + item.title}
                              className="p-3 sm:p-4 hover:bg-muted/20 transition-colors"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-3">

                                <div className="flex flex-1 items-start gap-3 sm:gap-4 min-w-0">
                                  <div className="shrink-0 pt-0.5">
                                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-600/20 flex items-center justify-center">
                                      <span className="text-xs font-semibold text-purple-400">
                                        {item.day.substring(0, 3)}
                                      </span>
                                    </div>
                                  </div>

                                  <div className="flex-1 min-w-0">
                                    <Link
                                      href={item.url}
                                      className="text-xs sm:text-sm font-medium text-foreground truncate hover:text-purple-400 hover:underline transition-colors"
                                      target="_blank"
                                    >
                                      {item.title}
                                    </Link>
                                    <p className="text-xs text-muted-foreground">
                                      {item.time}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                                  <div className="text-xs font-medium text-foreground/70 whitespace-nowrap">
                                    {item.day}, {item.date}
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="w-7 h-7 text-muted-foreground hover:text-purple-400"
                                    onClick={() => setEditingItem(item)}
                                  >
                                    <Pencil className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>

                              <div className="ml-10 sm:ml-12 space-y-2 sm:space-y-3">
                                <div>
                                  <p className="text-xs sm:text-sm font-semibold text-purple-400">
                                    Core Material:
                                  </p>
                                  <p className="text-xs sm:text-sm text-foreground">
                                    {item.coreMaterial}
                                  </p>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {item.description}
                                  </p>
                                </div>
                                {item.methods && item.methods.length > 0 && (
                                  <div className="mt-2">
                                    <p className="text-xs font-semibold text-purple-400 mb-1">
                                      Learning Methods:
                                    </p>
                                    <div className="flex flex-wrap gap-1 sm:gap-2">
                                      {item.methods.map((method, i) => (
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
                                      Tips & Tricks:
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
                  )
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-8 sm:py-12">
            <div className="text-muted-foreground mb-4">
              <Bot className="w-12 h-12 sm:w-16 sm:h-16 mx-auto opacity-30 mb-3 sm:mb-4 text-purple-600" />
              <p className="text-sm sm:text-lg">
                Start by filling the form below to create your study plan
              </p>
            </div>
          </div>
        )}
      </div>

      <div
        className={`${
          studyPlan ? "mt-auto" : ""
        } pt-6 sm:pt-8 border-t border-border/40 w-full`}
      >
        <div className="bg-card border border-border/40 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleGenerate();
            }}
            className="space-y-3 sm:space-y-4"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">

              <div>
                <label className="block text-xs sm:text-sm font-medium mb-2">
                  Select Subject
                </label>
                <Select value={subject} onValueChange={setSubject}>
                  <SelectTrigger className="bg-background border-border/40 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {subjectList.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium mb-2">
                  Study Duration
                </label>
                <Select value={duration} onValueChange={setDuration}>
                  <SelectTrigger className="bg-background border-border/40 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {durationOptions.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium mb-2">
                  User Type
                </label>
                <Select value={userType} onValueChange={setUserType}>
                  <SelectTrigger className="bg-background border-border/40 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {userTypeOptions.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 sm:px-6 gap-2 text-sm sm:text-base w-full"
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
                      {studyPlan && studyPlan.length > 0 ? "Add to Plan" : "Generate"}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <EditStudyPlanModal
        item={editingItem}
        onClose={() => setEditingItem(null)}
        onSave={handleSaveEdit}
      />
    </div>
  );
}
