import { getFaqById } from "@/lib/faq"
import { getFaqCategory } from "@/lib/faq-category"
import { FaqForm } from "@/src/components/admin/faq/listfaq/faq-form"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { HomeIcon } from "lucide-react"
import type { Metadata, ResolvingMetadata } from "next"

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { id } = await params

  return {
    title: `Edit FAQ - ${id}`,
  }
}

export default async function EditFaqPage({ params }: Props) {
  const { id } = await params
  const { faq, error: faqError } = await getFaqById(id)
  const { faqCategory, error: categoryError } = await getFaqCategory()

  if (faqError || categoryError) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md">{faqError || categoryError}</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/admin/dashboard">
              <HomeIcon className="h-4 w-4 mr-1" />
              Dashboard
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/admin/dashboard/faq">Faq</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/admin/dashboard/faq/list">List</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink>Edit</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Edit FAQ</h1>
        <p className="text-muted-foreground">Perbarui pertanyaan dan jawaban FAQ.</p>
      </div>

      <div className="border rounded-lg p-6">
        <FaqForm faq={faq} categories={faqCategory || []} isEdit={true} />
      </div>
    </div>
  )
}
