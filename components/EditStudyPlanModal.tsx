"use client"

import React, { useState, useEffect } from "react"
import { StudyPlanItem } from "@/lib/fake-data"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface EditModalProps {
  item: StudyPlanItem | null
  onClose: () => void
  onSave: (updatedItem: StudyPlanItem) => void
}

export function EditStudyPlanModal({ item, onClose, onSave }: EditModalProps) {
  const [formData, setFormData] = useState<StudyPlanItem | null>(null)

  useEffect(() => {
    setFormData(item)
  }, [item])

  if (!formData) return null

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => (prev ? { ...prev, [name]: value } : null))
  }

  const handleArrayChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
    field: "methods" | "tips"
  ) => {
    const { value } = e.target
    const arrayValue = value.split("\n").filter((line) => line.trim() !== "")
    setFormData((prev) => (prev ? { ...prev, [field]: arrayValue } : null))
  }

  const handleSaveClick = () => {
    if (formData) {
      onSave(formData)
    }
  }

  return (
    <Dialog open={!!item} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl bg-card border-border/60">
        <DialogHeader>
          <DialogTitle className="text-purple-400">Edit Study Session</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time">Time</Label>
            <Input
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="bg-background"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="coreMaterial">Core Material</Label>
            <Input
              id="coreMaterial"
              name="coreMaterial"
              value={formData.coreMaterial}
              onChange={handleChange}
              className="bg-background"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="methods">Learning Methods (one per line)</Label>
            <Textarea
              id="methods"
              name="methods"
              value={formData.methods.join("\n")}
              onChange={(e) => handleArrayChange(e, "methods")}
              className="bg-background"
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tips">Tips & Tricks (one per line)</Label>
            <Textarea
              id="tips"
              name="tips"
              value={formData.tips.join("\n")}
              onChange={(e) => handleArrayChange(e, "tips")}
              className="bg-background"
              rows={4}
            />
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="ghost">Cancel</Button>
          </DialogClose>
          <Button
            type="button"
            onClick={handleSaveClick}
            className="bg-purple-600 hover:bg-purple-700"
          >
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
