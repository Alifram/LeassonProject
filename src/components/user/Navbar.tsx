"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import {
  ChevronDown,
  LogOut,
  Menu,
  Settings,
  User,
  Home,
  BookOpen,
  Calendar,
  FileText,
  Users,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import NextImage from "next/image"
import { useSession, signOut } from "next-auth/react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

// Define program items to ensure consistency between mobile and desktop
const programItems = [
  { title: "Online Private", href: "/program/online-bootcamp", icon: <BookOpen className="h-4 w-4" /> },
  { title: "Online Batch", href: "/program/batch-bootcamp", icon: <Users className="h-4 w-4" /> },
  { title: "Online Group", href: "/program/group-class", icon: <Users className="h-4 w-4" /> },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isProgramOpen, setIsProgramOpen] = useState(false)
  const { data: session, status } = useSession()
  const isAuthenticated = status === "authenticated"
  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [userImage, setUserImage] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [profileData, setProfileData] = useState<any>(null)

  // Fetch profile data
  const fetchProfileData = async () => {
    if (!session?.user?.id) return

    try {
      const response = await fetch("/api/dashboard/protfile/")
      if (response.ok) {
        const data = await response.json()
        setProfileData(data)

        if (data.data?.student?.profile_picture && typeof data.data.student.profile_picture === "string") {
          setUserImage(data.data.student.profile_picture)
        } else if (data.data?.mentor?.profile_picture && typeof data.data.mentor.profile_picture === "string") {
          setUserImage(data.data.mentor.profile_picture)
        } else if (data.data?.writer?.profile_picture && typeof data.data.writer.profile_picture === "string") {
          setUserImage(data.data.writer.profile_picture)
        } else if (session.user.image && typeof session.user.image === "string") {
          setUserImage(session.user.image)
        }
      }
    } catch (error) {
      console.error("Error fetching profile data:", error)
    }
  }

  // Set user data from session
  useEffect(() => {
    if (isAuthenticated && session?.user) {
      setUserName(session.user.name || "")
      setUserEmail(session.user.email || "")

      // Set default image from session first
      if (session.user.image && typeof session.user.image === "string") {
        setUserImage(session.user.image)
      }

      // Then fetch profile data which might override the image
      fetchProfileData()
    }
  }, [session, isAuthenticated])

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const getLinkClass = (path: string) => {
    const isActive = pathname === path
    return `flex items-center gap-1.5 transition-colors duration-200 ${
      isActive
        ? "text-[#5596DF] font-semibold text-sm md:text-base"
        : "text-gray-600 hover:text-[#5596DF] text-sm md:text-base"
    }`
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" })
  }

  const getUserInitials = () => {
    if (!userName) return "TC"
    return userName
      .split(" ")
      .map((name) => name[0])
      .join("")
      .toUpperCase()
      .substring(0, 2)
  }

  return (
    <TooltipProvider>
      <header
        className={`w-full border-b border-black/10 bg-white/90 backdrop-blur-md fixed top-0 z-50 transition-all duration-300 ${scrolled ? "shadow-md h-14 md:h-16" : "h-16 md:h-18"}`}
      >
        <div className="w-full max-w-[1400px] px-4 md:px-8 lg:px-12 mx-auto flex h-full items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <NextImage
              src="/images/logo/logo-teencode.png"
              alt="TeenCode Logo"
              width={70}
              height={70}
              priority
              className={`transition-all duration-300 ${scrolled ? "scale-90" : "scale-100"}`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-6 md:flex md:ml-6 lg:ml-10">
            <Link href="/" className={getLinkClass("/")}>
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>

            <DropdownMenu modal={false}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger className="flex items-center gap-1.5 text-gray-600 hover:text-[#5596DF] transition-colors duration-200 text-sm md:text-base">
                    <BookOpen className="h-4 w-4" />
                    <span>Program</span>
                    <ChevronDown className="ml-0.5 h-3.5 w-3.5" />
                  </DropdownMenuTrigger>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p className="text-xs">Explore our programs</p>
                </TooltipContent>
              </Tooltip>

              <DropdownMenuContent
                align="start"
                sideOffset={8}
                className="overflow-auto max-h-[calc(100vh-100px)] w-56 p-1"
              >
                {programItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild className="focus:bg-[#EBF3FC] focus:text-[#5596DF] py-2">
                    <Link
                      href={item.href}
                      className="w-full hover:text-[#5596DF] transition-colors duration-200 flex items-center gap-2"
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/kelas" className={getLinkClass("/kelas")}>
              <BookOpen className="h-4 w-4" />
              <span>Kelas</span>
            </Link>

            <Link href="/event" className={getLinkClass("/event")}>
              <Calendar className="h-4 w-4" />
              <span>Event</span>
              {/* Example of a notification badge */}
              <Badge variant="outline" className="ml-1 bg-[#5596DF]/10 text-[#5596DF] text-[10px] px-1.5 py-0 h-4">
                New
              </Badge>
            </Link>

            <Link href="/artikel" className={getLinkClass("/artikel")}>
              <FileText className="h-4 w-4" />
              <span>Artikel</span>
            </Link>

            <Link href="/mentor" className={getLinkClass("/mentor")}>
              <Users className="h-4 w-4" />
              <span>Mentor</span>
            </Link>
          </nav>

          {/* Auth Buttons or User Profile */}
          <div className="hidden items-center space-x-4 md:flex md:ml-auto">
            {isAuthenticated ? (
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 px-3 hover:bg-[#EBF3FC] hover:text-[#5596DF] transition-all duration-200"
                  >
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8 border-2 border-[#5596DF]/30 overflow-hidden ring-2 ring-[#5596DF]/10">
                        {typeof userImage === "string" && userImage ? (
                          <AvatarImage
                            src={userImage || "/placeholder.svg"}
                            alt={userName || "User"}
                            className="h-full w-full object-cover"
                            onError={() => setImageError(true)}
                          />
                        ) : null}
                        <AvatarFallback className="bg-[#EBF3FC] text-[#5596DF] text-xs font-medium">
                          {getUserInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col items-start">
                        <span className="text-xs font-medium">{userName}</span>
                        <span className="text-xs text-gray-500">{userEmail}</span>
                      </div>
                      <ChevronDown className="ml-1 h-3 w-3" />
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 p-1">
                  <DropdownMenuItem asChild className="py-2 focus:bg-[#EBF3FC] focus:text-[#5596DF]">
                    <Link href="/dashboard" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="py-2 focus:bg-[#EBF3FC] focus:text-[#5596DF]">
                    <Link href="/settings" className="flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleSignOut}
                    className="flex items-center gap-2 text-red-500 focus:text-red-500 focus:bg-red-50 py-2"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href="/login"
                      className="rounded-md px-5 py-2 h-9 border border-gray-300 text-sm text-gray-600 hover:bg-gray-100 hover:text-[#5596DF] hover:border-[#5596DF] transition-all duration-200 flex items-center justify-center gap-1.5"
                    >
                      <User className="h-3.5 w-3.5" />
                      Masuk
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p className="text-xs">Login to your account</p>
                  </TooltipContent>
                </Tooltip>

                <Link
                  href="/register"
                  className="rounded-md bg-[#5596DF] px-5 py-2 h-9 text-sm text-white hover:bg-[#3E7BBF] transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md"
                >
                  <User className="h-3.5 w-3.5" />
                  Daftar
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Sheet>
            <Tooltip>
              <TooltipTrigger asChild>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden hover:bg-[#EBF3FC] hover:text-[#5596DF] transition-colors duration-200"
                    aria-label="Open menu"
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p className="text-xs">Open menu</p>
              </TooltipContent>
            </Tooltip>

            <SheetContent side="right" className="w-[85vw] max-w-[300px] p-0 sm:max-w-sm">
              <SheetHeader className="border-b p-4 bg-[#5596DF]/5">
                <SheetTitle className="text-left text-xl font-normal text-[#5596DF] flex items-center gap-2">
                  <Menu className="h-5 w-5" />
                  Menu
                </SheetTitle>
              </SheetHeader>
              <div className="flex h-full flex-col">
                {/* User Profile in Mobile Menu (if authenticated) */}
                {isAuthenticated && (
                  <div className="border-b p-4 bg-[#EBF3FC]/30">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12 border-2 border-[#5596DF]/30 overflow-hidden ring-2 ring-[#5596DF]/10">
                        {typeof userImage === "string" && userImage ? (
                          <AvatarImage
                            src={userImage || "/placeholder.svg"}
                            alt={userName || "User"}
                            className="h-full w-full object-cover"
                            onError={() => setImageError(true)}
                          />
                        ) : null}
                        <AvatarFallback className="bg-[#EBF3FC] text-[#5596DF] text-sm font-medium">
                          {getUserInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium">{userName}</span>
                        <span className="text-xs text-gray-500">{userEmail}</span>
                      </div>
                    </div>
                  </div>
                )}

                <nav className="flex-1 space-y-1 p-4">
                  <Link
                    href="/"
                    className={`flex items-center justify-between py-3 px-2 text-base hover:bg-[#EBF3FC]/50 rounded-md transition-colors duration-200 ${
                      pathname === "/"
                        ? "text-[#5596DF] font-semibold bg-[#EBF3FC]/30"
                        : "text-gray-700 hover:text-[#5596DF]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Home className="h-5 w-5" />
                      <span>Home</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </Link>

                  <div>
                    <button
                      className="flex w-full items-center justify-between py-3 px-2 text-base text-gray-700 hover:text-[#5596DF] hover:bg-[#EBF3FC]/50 rounded-md transition-colors duration-200"
                      onClick={() => setIsProgramOpen(!isProgramOpen)}
                      aria-expanded={isProgramOpen}
                      aria-controls="program-submenu"
                    >
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-5 w-5" />
                        <span>Program</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${isProgramOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <div id="program-submenu" className={`ml-10 space-y-1 mt-1 ${isProgramOpen ? "block" : "hidden"}`}>
                      {programItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-center gap-2 py-2 px-2 text-base rounded-md transition-colors duration-200 ${
                            pathname === item.href
                              ? "text-[#5596DF] font-semibold bg-[#EBF3FC]/30"
                              : "text-gray-700 hover:text-[#5596DF] hover:bg-[#EBF3FC]/50"
                          }`}
                        >
                          {item.icon}
                          <span>{item.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/kelas"
                    className={`flex items-center justify-between py-3 px-2 text-base hover:bg-[#EBF3FC]/50 rounded-md transition-colors duration-200 ${
                      pathname === "/kelas"
                        ? "text-[#5596DF] font-semibold bg-[#EBF3FC]/30"
                        : "text-gray-700 hover:text-[#5596DF]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <BookOpen className="h-5 w-5" />
                      <span>Kelas</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </Link>

                  <Link
                    href="/event"
                    className={`flex items-center justify-between py-3 px-2 text-base hover:bg-[#EBF3FC]/50 rounded-md transition-colors duration-200 ${
                      pathname === "/event"
                        ? "text-[#5596DF] font-semibold bg-[#EBF3FC]/30"
                        : "text-gray-700 hover:text-[#5596DF]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5" />
                      <span>Event</span>
                      <Badge
                        variant="outline"
                        className="ml-1 bg-[#5596DF]/10 text-[#5596DF] text-[10px] px-1.5 py-0 h-4"
                      >
                        New
                      </Badge>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </Link>

                  <Link
                    href="/artikel"
                    className={`flex items-center justify-between py-3 px-2 text-base hover:bg-[#EBF3FC]/50 rounded-md transition-colors duration-200 ${
                      pathname === "/artikel"
                        ? "text-[#5596DF] font-semibold bg-[#EBF3FC]/30"
                        : "text-gray-700 hover:text-[#5596DF]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5" />
                      <span>Artikel</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </Link>

                  <Link
                    href="/mentor"
                    className={`flex items-center justify-between py-3 px-2 text-base hover:bg-[#EBF3FC]/50 rounded-md transition-colors duration-200 ${
                      pathname === "/mentor"
                        ? "text-[#5596DF] font-semibold bg-[#EBF3FC]/30"
                        : "text-gray-700 hover:text-[#5596DF]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5" />
                      <span>Mentor</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </Link>

                  {/* User-specific links in mobile menu */}
                  {isAuthenticated && (
                    <>
                      <div className="h-px bg-gray-200 my-2"></div>

                      <Link
                        href="/dashboard"
                        className={`flex items-center justify-between py-3 px-2 text-base hover:bg-[#EBF3FC]/50 rounded-md transition-colors duration-200 ${
                          pathname === "/dashboard"
                            ? "text-[#5596DF] font-semibold bg-[#EBF3FC]/30"
                            : "text-gray-700 hover:text-[#5596DF]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <User className="h-5 w-5" />
                          <span>Dashboard</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </Link>

                      <Link
                        href="/settings"
                        className={`flex items-center justify-between py-3 px-2 text-base hover:bg-[#EBF3FC]/50 rounded-md transition-colors duration-200 ${
                          pathname === "/settings"
                            ? "text-[#5596DF] font-semibold bg-[#EBF3FC]/30"
                            : "text-gray-700 hover:text-[#5596DF]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Settings className="h-5 w-5" />
                          <span>Settings</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </Link>
                    </>
                  )}
                </nav>

                <div className="border-t p-4 space-y-3">
                  {isAuthenticated ? (
                    <Button
                      onClick={handleSignOut}
                      variant="outline"
                      className="w-full rounded-md border-red-300 bg-white text-base text-red-500 hover:bg-red-50 hover:text-red-600 hover:border-red-500 flex items-center justify-center gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </Button>
                  ) : (
                    <>
                      <Link href="/login" className="block w-full">
                        <Button
                          variant="outline"
                          className="w-full rounded-md border-gray-300 bg-white text-base text-gray-700 hover:bg-gray-50 hover:text-[#5596DF] hover:border-[#5596DF] flex items-center justify-center gap-2"
                        >
                          <User className="h-4 w-4" />
                          Masuk
                        </Button>
                      </Link>
                      <Link href="/register" className="block w-full">
                        <Button className="w-full rounded-md bg-[#5596DF] text-base text-white hover:bg-[#3E7BBF] flex items-center justify-center gap-2 shadow-sm">
                          <User className="h-4 w-4" />
                          Daftar
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </TooltipProvider>
  )
}
