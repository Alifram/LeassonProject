"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createFaqCategory, updateFaqCategory } from "@/lib/faq-category"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2 } from "lucide-react"
import Swal from "sweetalert2"

interface CategoryFormProps {
  category?: {
    id: string
    name: string
  }
  isEdit?: boolean
}

export function CategoryForm({ category, isEdit = false }: CategoryFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    id: category?.id || "",
    name: category?.name || "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      let result

      if (isEdit) {
        result = await updateFaqCategory(formData)
      } else {
        result = await createFaqCategory(formData)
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
          text: isEdit ? "Kategori FAQ berhasil diperbarui" : "Kategori FAQ berhasil dibuat",
        }).then(() => {
          router.push("/admin/dashboard/faq/category")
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
          <Label htmlFor="name">Nama Kategori</Label>
          <Input id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={() => router.push("/admin/dashboard/faq/category")}>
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
