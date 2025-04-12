import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface PageHeaderProps {
  title: string
  description?: string
  backLink?: string
  backLabel?: string
}

export default function PageHeader({
  title,
  description,
  backLink = "/dashboard",
  backLabel = "Kembali ke Dashboard",
}: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#5596DF] to-[#3E7BBF] opacity-90"></div>

      {/* Decorative elements */}
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-[-80px] left-[-20px] w-80 h-80 bg-white/5 rounded-full blur-xl"></div>

      <div className="relative py-12 md:py-16 px-4 md:px-8 mb-8 shadow-lg">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col space-y-4">
            <Link
              href={backLink}
              className="flex items-center gap-2 text-white/90 hover:text-white transition-all w-fit group bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-sm md:text-base">{backLabel}</span>
            </Link>

            <div className="mt-2">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight">{title}</h1>
              {description && (
                <p className="text-white/80 mt-3 max-w-3xl text-sm md:text-base leading-relaxed">{description}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-white rounded-t-[50%] transform translate-y-4"></div>
    </div>
  )
}
