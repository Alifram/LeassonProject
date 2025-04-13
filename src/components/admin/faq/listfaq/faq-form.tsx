"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createFaq, updateFaq } from "@/lib/faq"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2 } from "lucide-react"
import Swal from "sweetalert2"

interface FaqFormProps {
  faq?: {
    id: string
    question: string
    answer: string
    faq_category_id: string
  }
  categories: {
    id: string
    name: string
  }[]
  isEdit?: boolean
}

export function FaqForm({ faq, categories, isEdit = false }: FaqFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    id: faq?.id || "",
    question: faq?.question || "",
    answer: faq?.answer || "",
    faq_category_id: faq?.faq_category_id || "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, faq_category_id: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      let result

      if (isEdit) {
        result = await updateFaq(formData)
      } else {
        result = await createFaq(formData)
      }

      if (result.error) {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: result.error,
        })
      } else {
        Swal.fire({
          icon: "success",
          title: "Berhasil",
          text: isEdit ? "FAQ berhasil diperbarui" : "FAQ berhasil dibuat",
        }).then(() => {
          router.push("/admin/dashboard/faq/list")
        })
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Terjadi kesalahan saat menyimpan data",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="question">Pertanyaan</Label>
          <Input id="question" name="question" value={formData.question} onChange={handleChange} required />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="answer">Jawaban</Label>
          <Textarea id="answer" name="answer" value={formData.answer} onChange={handleChange} rows={5} required />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="faq_category_id">Kategori</Label>
          <Select value={formData.faq_category_id} onValueChange={handleSelectChange} required>
            <SelectTrigger>
              <SelectValue placeholder="Pilih kategori" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={() => router.push("/admin/dashboard/faq/list")}>
          Batal
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEdit ? "Perbarui" : "Simpan"}
        </Button>
      </div>
    </form>
  )
}
