import { getListFaq } from "@/lib/faq"
import { ListFaq } from "@/src/components/admin/faq/listfaq/list-faq"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { HomeIcon } from "lucide-react"
import { unstable_noStore } from "next/cache"

export default async function FaqListPage() {
  // Mencegah caching untuk memastikan data selalu fresh
  unstable_noStore()

  const { Listfaq, error } = await getListFaq()

  console.log("FAQ Data in page:", Listfaq ? Listfaq.length : 0, "items") // Log jumlah data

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
            <BreadcrumbLink>List</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">List Faq</h1>
        <p className="text-muted-foreground">Kelola daftar Faq Anda.</p>
      </div>

      {error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md">
          {error}
        </div>
      ) : (
        <ListFaq listFaq={Listfaq || []} />
      )}
    </div>
  )
}
