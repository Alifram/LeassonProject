"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { deleteFaq } from "@/lib/faq"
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
import { Edit, Plus, Trash2, RefreshCw } from "lucide-react"
import Swal from "sweetalert2"

interface FaqListProps {
  listFaq: {
    id: string
    question: string
    answer: string
    faq_category_id: string
    faq_categories?: {
      id?: string
      name?: string
    } | null
    created_at: Date
    updated_at: Date
    deleted_at: Date | null
  }[]
}

export function ListFaq({ listFaq }: FaqListProps) {
  const [faqList, setFaqList] = useState<FaqListProps["listFaq"]>([])
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [faqToDelete, setFaqToDelete] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    console.log("ListFaq received data:", listFaq)
    if (Array.isArray(listFaq)) {
      setFaqList(listFaq)
    } else {
      console.error("listFaq is not an array:", listFaq)
      setFaqList([])
    }
  }, [listFaq])

  const confirmDelete = (id: string) => {
    setFaqToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const handleDelete = async () => {
    if (!faqToDelete) return

    setIsDeleting(true)
    try {
      const result = await deleteFaq(faqToDelete)

      if (result.success) {
        setFaqList(faqList.filter((faq) => faq.id !== faqToDelete))
        Swal.fire({
          icon: "success",
          title: "Berhasil",
          text: "FAQ berhasil dihapus",
        })
      } else {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: result.error || "Gagal menghapus FAQ",
        })
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Terjadi kesalahan saat menghapus FAQ",
      })
    } finally {
      setIsDeleting(false)
      setIsDeleteDialogOpen(false)
      setFaqToDelete(null)
    }
  }

  const handleRefresh = async () => {
    setIsLoading(true)
    try {
      // Refresh halaman untuk mendapatkan data terbaru
      window.location.reload()
    } catch (error) {
      console.error("Error refreshing data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <h2 className="text-xl font-bold">Daftar FAQ</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRefresh} disabled={isLoading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Button asChild>
            <Link href="/admin/dashboard/faq/list/create">
              <Plus className="mr-2 h-4 w-4" /> Tambah FAQ
            </Link>
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">No</TableHead>
              <TableHead>Pertanyaan</TableHead>
              <TableHead>Jawaban</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead className="w-[150px]">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {faqList && faqList.length > 0 ? (
              faqList.map((faq, index) => (
                <TableRow key={faq.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{faq.question}</TableCell>
                  <TableCell>{faq.answer}</TableCell>
                  <TableCell>
                    {faq.faq_categories?.name ||
                      (faq.faq_category_id === "virtual-assistant" ? "Asisten Virtual" : "-")}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="icon" asChild>
                        <Link href={`/admin/dashboard/faq/list/edit/${faq.id}`}>
                          <Edit className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-red-500"
                        onClick={() => confirmDelete(faq.id)}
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
                  Tidak ada data FAQ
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
              Apakah Anda yakin ingin menghapus FAQ ini? Tindakan ini tidak dapat dibatalkan.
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
