import { getFaqCategory } from "@/lib/faq-category"
import { CategoryList } from "@/src/components/admin/faq/category/category-list"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { HomeIcon } from "lucide-react"

export const dynamic = "force-dynamic"
export const revalidate = 0

export default async function CategoryFaqPage() {
  const { faqCategory, error } = await getFaqCategory()

  console.log("Fetched FAQ categories:", faqCategory)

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
            <BreadcrumbLink>Kategori</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Kategori FAQ</h1>
        <p className="text-muted-foreground">Kelola kategori FAQ yang tersedia di sistem.</p>
      </div>

      <CategoryList categories={faqCategory || []} />
    </div>
  )
}
