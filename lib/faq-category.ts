"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { v4 as uuidv4 } from "uuid"


export async function ensureVirtualAssistantCategory() {
  try {
    // Cek apakah kategori sudah ada
    const existingCategory = await prisma.faq_categories.findFirst({
      where: {
        id: "virtual-assistant",
      },
    })

    if (!existingCategory) {
      // Buat kategori baru jika belum ada
      await prisma.faq_categories.create({
        data: {
          id: "virtual-assistant",
          name: "Asisten Virtual",
          created_at: new Date(),
          updated_at: new Date(),
        },
      })
    }

    return { success: true }
  } catch (error) {
    console.error("Error memastikan kategori asisten virtual:", error)
    return { error: "Gagal membuat kategori asisten virtual" }
  }
}
export async function getFaqCategory() {
  try {
    const faqCategory = await prisma.faq_categories.findMany({
      where: {
        deleted_at: null,
      },
      include: {
        faqs: {
          select: {
            id: true,
            question: true,
            answer: true,
            created_at: true,
            updated_at: true,
            deleted_at: true,
          },
          where: {
            deleted_at: null, // Hanya ambil FAQ yang belum dihapus
          },
        },
      },
      orderBy: {
        created_at: "desc",
      },
    })
    return { faqCategory }
  } catch (error) {
    console.error("Error fetching faqCategory:", error)
    return { error: "Gagal mengambil data faqCategory" }
  }
}

export async function getFaqCategoryById(id: string) {
  try {
    const faqCategory = await prisma.faq_categories.findUnique({
      where: { id },
      include: {
        faqs: {
          select: {
            id: true,
            question: true,
            answer: true,
            created_at: true,
            updated_at: true,
            deleted_at: true,
          },
          where: {
            deleted_at: null, // Hanya ambil FAQ yang belum dihapus
          },
        },
      },
    })
    if (!faqCategory) {
      return { error: "FaqCategory tidak ditemukan" }
    }
    return { faqCategory }
  } catch (error) {
    console.error("Error fetching faqCategory:", error)
    return { error: "Gagal mengambil data faqCategory" }
  }
}

export async function createFaqCategory(data: any) {
  try {
    const faqCategory = await prisma.faq_categories.create({
      data: {
        id: uuidv4(),
        name: data.name,
        created_at: new Date(),
        updated_at: new Date(),
      },
    })

    revalidatePath("/admin/dashboard/faq/category")

    return { faqCategory }
  } catch (error) {
    console.error("Error creating faqCategory:", error)
    return { error: "Gagal membuat faqCategory" }
  }
}

export async function updateFaqCategory(data: any) {
  try {
    const faqCategory = await prisma.faq_categories.update({
      where: { id: data.id },
      data: {
        name: data.name,
        updated_at: new Date(),
      },
    })

    revalidatePath("/admin/dashboard/faq/category")

    return { faqCategory }
  } catch (error) {
    console.error("Error updating faqCategory:", error)
    return { error: "Gagal memperbarui faqCategory" }
  }
}

export async function deleteFaqCategory(id: string) {
  try {
    // Periksa apakah kategori memiliki FAQ yang belum dihapus
    const category = await prisma.faq_categories.findUnique({
      where: { id },
      include: {
        faqs: {
          where: {
            deleted_at: null,
          },
        },
      },
    })

    if (category && category.faqs && category.faqs.length > 0) {
      return { error: "Kategori ini memiliki FAQ terkait. Hapus FAQ terlebih dahulu." }
    }

    await prisma.faq_categories.update({
      where: { id },
      data: {
        deleted_at: new Date(),
      },
    })

    revalidatePath("/admin/dashboard/faq/category")

    return { success: true }
  } catch (error) {
    console.error("Error deleting faqCategory:", error)
    return { error: "Gagal menghapus faqCategory" }
  }
}
