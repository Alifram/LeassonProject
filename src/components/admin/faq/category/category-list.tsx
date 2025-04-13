"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { deleteFaqCategory } from "@/lib/faq-category"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Edit, Plus, Trash2 } from "lucide-react"
import Swal from "sweetalert2"

interface CategoryListProps {
  categories: {
    id: string
    name: string
    faqs: {
      id: string
      question: string
      answer: string
    }[]
  }[]
}

export function CategoryList({ categories }: CategoryListProps) {
  const [categoryList, setCategoryList] = useState(categories || [])
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [categoryToDelete, setCategoryToDelete] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  // Update state when props change
  useEffect(() => {
    if (categories) {
      setCategoryList(categories)
    }
  }, [categories])

  const confirmDelete = (id: string) => {
    // Check if category has FAQs
    const category = categoryList.find((cat) => cat.id === id)
    if (category && category.faqs && category.faqs.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Tidak dapat menghapus",
        text: "Kategori ini memiliki FAQ terkait. Hapus FAQ terlebih dahulu sebelum menghapus kategori.",
      })
      return
    }

    setCategoryToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const handleDelete = async () => {
    if (!categoryToDelete) return

    setIsDeleting(true)
    try {
      const result = await deleteFaqCategory(categoryToDelete)

      if (result.success) {
        // Update local state to remove the deleted category
        setCategoryList(categoryList.filter((category) => category.id !== categoryToDelete))

        Swal.fire({
          icon: "success",
          title: "Berhasil",
          text: "Kategori FAQ berhasil dihapus",
        })

        // Force reload the page to ensure we get fresh data
        window.location.reload()
      } else {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: result.error || "Gagal menghapus kategori FAQ",
        })
      }
    } catch (error) {
      console.error("Error deleting category:", error)
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Terjadi kesalahan saat menghapus kategori FAQ",
      })
    } finally {
      setIsDeleting(false)
      setIsDeleteDialogOpen(false)
      setCategoryToDelete(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <h2 className="text-xl font-bold">Daftar Kategori FAQ</h2>
        <Button asChild>
          <Link href="/admin/dashboard/faq/category/create">
            <Plus className="mr-2 h-4 w-4" /> Tambah Kategori
          </Link>
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">No</TableHead>
              <TableHead>Nama Kategori</TableHead>
              <TableHead className="w-[100px] text-center">Jumlah FAQ</TableHead>
              <TableHead className="w-[150px]">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categoryList && categoryList.length > 0 ? (
              categoryList.map((category, index) => (
                <TableRow key={category.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{category.name}</TableCell>
                  <TableCell className="text-center">{category.faqs?.length || 0}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="icon" asChild>
                        <Link href={`/admin/dashboard/faq/category/edit/${category.id}`}>
                          <Edit className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-red-500"
                        onClick={() => confirmDelete(category.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-4">
                  Tidak ada data kategori FAQ
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus kategori FAQ ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Batal</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-500 text-white hover:bg-red-600"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Menghapus..." : "Hapus"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
