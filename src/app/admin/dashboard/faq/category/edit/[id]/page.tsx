import { getFaqCategoryById } from "@/lib/faq-category"
import { CategoryForm } from "@/src/components/admin/faq/category/category-form"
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
    title: `Edit Kategori FAQ - ${id}`,
  }
}

export default async function EditCategoryPage({ params }: Props) {
  const { id } = await params
  const { faqCategory, error } = await getFaqCategoryById(id)

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md">{error}</div>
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
            <BreadcrumbLink href="/admin/dashboard/faq/category">Kategori</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink>Edit</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Edit Kategori FAQ</h1>
        <p className="text-muted-foreground">Perbarui informasi kategori FAQ.</p>
      </div>

      <div className="border rounded-lg p-6">
        <CategoryForm category={faqCategory} isEdit={true} />
      </div>
    </div>
  )
}
