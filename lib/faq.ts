"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { v4 as uuidv4 } from "uuid"

export async function getListFaq() {
  try {
    const FaqRaw = await prisma.faqs.findMany({
      where: {
        deleted_at: null,
      },
      include: {
        faq_categories: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        created_at: "desc",
      },
    })

    // Convert Decimal to plain objects using JSON serialization
    const Listfaq = JSON.parse(JSON.stringify(FaqRaw))

    console.log("Data FAQ yang diambil:", Listfaq) // Tambahkan log untuk debugging

    return { Listfaq }
  } catch (error) {
    console.error("Error fetching faq:", error)
    return { error: "Gagal mengambil data faq" }
  }
}

export async function getFaqById(id: string) {
  try {
    const faqRaw = await prisma.faqs.findUnique({
      where: { id },
      include: {
        faq_categories: {
          select: {
            name: true,
          },
        },
      },
    })

    if (!faqRaw) {
      return { error: "Faq tidak ditemukan" }
    }

    // Convert Decimal to plain objects using JSON serialization
    const faq = JSON.parse(JSON.stringify(faqRaw))

    return { faq }
  } catch (error) {
    console.error("Error fetching faq:", error)
    return { error: "Gagal mengambil data faq" }
  }
}

export async function createFaq(data: any) {
  try {
    const faq = await prisma.faqs.create({
      data: {
        id: uuidv4(),
        question: data.question,
        answer: data.answer,
        faq_category_id: data.faq_category_id,
        created_at: new Date(),
        updated_at: new Date(),
      },
    })

    revalidatePath("/admin/dashboard/faq/list")

    return { faq }
  } catch (error) {
    console.error("Error creating faq:", error)
    return { error: "Gagal membuat faq" }
  }
}

export async function updateFaq(data: any) {
  try {
    const faq = await prisma.faqs.update({
      where: { id: data.id },
      data: {
        question: data.question,
        answer: data.answer,
        faq_category_id: data.faq_category_id,
        updated_at: new Date(),
      },
    })

    revalidatePath("/admin/dashboard/faq/list")

    return { faq }
  } catch (error) {
    console.error("Error updating faq:", error)
    return { error: "Gagal mengubah faq" }
  }
}

export async function deleteFaq(id: string) {
  try {
    await prisma.faqs.update({
      where: { id },
      data: {
        deleted_at: new Date(),
      },
    })

    revalidatePath("/admin/dashboard/faq/list")

    return { success: true }
  } catch (error) {
    console.error("Error deleting faq:", error)
    return { error: "Gagal menghapus faq" }
  }
}
