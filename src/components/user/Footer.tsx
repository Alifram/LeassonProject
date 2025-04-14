import Link from "next/link"
import Image from "next/image"
import {
  Instagram,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Home,
  BookOpen,
  FileText,
  Users,
  Calendar,
  ChevronRight,
} from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-white text-gray-800 pt-16 pb-8 border-t">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo and Address Section */}
          <div className="flex flex-col space-y-5">
            <div className="flex items-center">
              <Image
                src="/images/logo/logo-teencode.png"
                alt="TeenCode Logo"
                width={140}
                height={140}
                className="h-auto"
              />
            </div>
            <div className="text-base font-medium text-gray-800">Teen Code Academy</div>
            <div className="flex items-start space-x-2 text-sm text-gray-600">
              <MapPin className="h-5 w-5 text-[#5596DF] flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                JL. DI PANJAITAN,
                <br />
                PURWOKERTO SELATAN KAB.
                <br />
                BANYUMAS JAWA TENGAH.
              </p>
            </div>

            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Phone className="h-4 w-4 text-[#5596DF]" />
              <span>+62 857-9976-5680</span>
            </div>

            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Mail className="h-4 w-4 text-[#5596DF]" />
              <span>teencode2025@gmail.com</span>
            </div>

            <div className="mt-2">
              <Link
                href="https://www.instagram.com/teen.codee"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 text-white hover:shadow-lg transition-all duration-300 hover:scale-110"
              >
                <Instagram size={20} />
              </Link>
            </div>
          </div>

          {/* Tautan Section */}
          <div>
            <h3 className="text-lg font-semibold mb-6 relative inline-block pb-2 after:content-[''] after:absolute after:w-12 after:h-1 after:bg-[#5596DF] after:left-0 after:bottom-0">
              Tautan
            </h3>
            <ul className="space-y-3 mt-6">
              {[
                { name: "Home", icon: <Home size={16} /> },
                { name: "Kelas", icon: <BookOpen size={16} /> },
                { name: "Artikel", icon: <FileText size={16} /> },
                { name: "Mentor", icon: <Users size={16} /> },
                { name: "Event", icon: <Calendar size={16} /> },
              ].map((item) => (
                <li key={item.name} className="group">
                  <Link
                    href={`/${item.name === "Home" ? "" : item.name.toLowerCase()}`}
                    className="text-gray-600 hover:text-[#5596DF] transition-colors duration-300 flex items-center group"
                  >
                    <span className="inline-block w-1.5 h-1.5 bg-[#5596DF] rounded-full mr-2 opacity-0 transform -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"></span>
                    <span className="text-[#5596DF] mr-2">{item.icon}</span>
                    {item.name}
                    <ChevronRight className="ml-auto h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#5596DF]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Program Section */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold mb-6 relative inline-block pb-2 after:content-[''] after:absolute after:w-12 after:h-1 after:bg-[#5596DF] after:left-0 after:bottom-0">
              Program
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="bg-gradient-to-br from-white to-blue-50 p-5 rounded-lg hover:shadow-md transition-all duration-300 border border-blue-100 group">
                <div className="flex items-start">
                  <div className="bg-[#5596DF]/10 rounded-full p-2 mr-3">
                    <Users className="h-5 w-5 text-[#5596DF]" />
                  </div>
                  <div>
                    <Link
                      href="/program/online-bootcamp"
                      className="text-gray-800 group-hover:text-[#5596DF] transition-colors font-medium block flex items-center"
                    >
                      Online Private
                      <ArrowRight className="ml-2 h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">Belajar secara private dengan mentor profesional</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-blue-50 p-5 rounded-lg hover:shadow-md transition-all duration-300 border border-blue-100 group">
                <div className="flex items-start">
                  <div className="bg-[#5596DF]/10 rounded-full p-2 mr-3">
                    <Users className="h-5 w-5 text-[#5596DF]" />
                  </div>
                  <div>
                    <Link
                      href="/program/batch-bootcamp"
                      className="text-gray-800 group-hover:text-[#5596DF] transition-colors font-medium block flex items-center"
                    >
                      Online Batch
                      <ArrowRight className="ml-2 h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">Belajar dalam batch dengan jadwal tertentu</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-blue-50 p-5 rounded-lg hover:shadow-md transition-all duration-300 border border-blue-100 group">
                <div className="flex items-start">
                  <div className="bg-[#5596DF]/10 rounded-full p-2 mr-3">
                    <Users className="h-5 w-5 text-[#5596DF]" />
                  </div>
                  <div>
                    <Link
                      href="/program/group-class"
                      className="text-gray-800 group-hover:text-[#5596DF] transition-colors font-medium block flex items-center"
                    >
                      Online Group
                      <ArrowRight className="ml-2 h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">Belajar dalam kelompok kecil yang interaktif</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section with Horizontal Line */}
        <div className="border-t border-gray-200 my-8"></div>

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600 mb-4 md:mb-0">
            © {new Date().getFullYear()} Dilesin, All Rights Reserved. Design By{" "}
            <Link
              href="https://teencode.id"
              className="text-[#5596DF] hover:text-[#3E7BBF] transition-colors font-medium"
            >
              TeenCode
            </Link>
          </p>

          <div className="flex space-x-6">
            <Link href="/privacy-policy" className="text-sm text-gray-600 hover:text-[#5596DF] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-sm text-gray-600 hover:text-[#5596DF] transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="text-sm text-gray-600 hover:text-[#5596DF] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
