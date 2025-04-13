"use client"

import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function RefreshButton() {
  const router = useRouter()
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)

    try {
      // Panggil API untuk menyegarkan data FAQ
      await fetch("/api/refresh-faq", { method: "POST" })

      // Refresh halaman dengan parameter timestamp baru
      router.refresh()

      // Tambahkan parameter refresh ke URL untuk memaksa revalidasi
      const newUrl = new URL(window.location.href)
      newUrl.searchParams.set("refresh", Date.now().toString())
      router.push(newUrl.toString())
    } catch (error) {
      console.error("Error refreshing data:", error)
    } finally {
      setIsRefreshing(false)
    }
  }

  return (
    <Button onClick={handleRefresh} disabled={isRefreshing} variant="outline" size="sm">
      <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
      Segarkan Data
    </Button>
  )
}
