"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { type Message, chatWithGroq } from "@/lib/groq-ai"
import { Button } from "@/components/ui/button"
import { Loader2, Send, X, MessageCircle, Bot, User } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

// Fungsi untuk memformat teks dengan menghilangkan simbol markdown
function formatText(text: string): string {
  // Menghilangkan simbol ** untuk bold
  let formattedText = text.replace(/\*\*(.*?)\*\*/g, "$1")

  // Menghilangkan simbol * untuk list item dan menggantinya dengan bullet point
  formattedText = formattedText.replace(/\* /g, "• ")

  return formattedText
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Scroll ke pesan terbaru
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  // Focus input saat chatbot dibuka
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 300)
    }
  }, [isOpen])

  // Pesan selamat datang
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true)
      setTimeout(() => {
        setMessages([
          {
            role: "assistant",
            content: "Halo! Selamat datang di TeenCode. Ada yang bisa saya bantu?",
          },
        ])
        setIsTyping(false)
      }, 1000)
    }
  }, [isOpen, messages.length])

  // Menangani pengiriman pesan
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)
    setIsTyping(true)

    try {
      console.log("🚀 Mengirim pesan ke Groq AI:", input)
      const { response } = await chatWithGroq([...messages, userMessage])
      console.log("✅ Respons diterima dari Groq AI:", response.substring(0, 100) + "...")

      // Format respons untuk menghilangkan simbol markdown
      const formattedResponse = formatText(response)

      // Simulasi pengetikan dengan delay
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: formattedResponse,
          },
        ])
        setIsTyping(false)
        setIsLoading(false)
      }, 500)
    } catch (error) {
      console.error("Error saat mengirim pesan:", error)
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Maaf, terjadi kesalahan. Silakan coba lagi nanti.",
          },
        ])
        setIsTyping(false)
        setIsLoading(false)
      }, 500)
    }
  }

  // Tampilan chatbot
  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Tombol untuk membuka/menutup chatbot */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className={`rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition-all duration-300 ${
            isOpen
              ? "bg-red-500 hover:bg-red-600 rotate-90"
              : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          }`}
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </Button>
      </motion.div>

      {/* Panel chatbot */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-16 right-0 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-t-2xl">
              <div className="flex items-center gap-2">
                <Bot size={24} className="text-white" />
                <div>
                  <h3 className="font-bold text-lg">Asisten TeenCode</h3>
                  <p className="text-xs text-blue-100">Tanyakan apa saja tentang kursus kami</p>
                </div>
              </div>
            </div>

            {/* Area pesan */}
            <div className="flex-1 p-4 overflow-y-auto max-h-96 min-h-[320px] bg-gray-50">
              <AnimatePresence>
                {messages.length === 0 && !isTyping ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center text-gray-500 space-y-3"
                  >
                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                      <Bot size={32} className="text-blue-500" />
                    </div>
                    <div>
                      <p className="font-medium">Asisten Virtual TeenCode</p>
                      <p className="text-sm mt-1">Siap membantu menjawab pertanyaan Anda</p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`flex max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                              msg.role === "user" ? "ml-2 bg-blue-100" : "mr-2 bg-purple-100"
                            }`}
                          >
                            {msg.role === "user" ? (
                              <User size={16} className="text-blue-600" />
                            ) : (
                              <Bot size={16} className="text-purple-600" />
                            )}
                          </div>
                          <div>
                            <div
                              className={`p-3 rounded-2xl ${
                                msg.role === "user"
                                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-tr-none"
                                  : "bg-white border border-gray-200 text-gray-800 rounded-tl-none shadow-sm"
                              }`}
                            >
                              <div className="whitespace-pre-wrap">{msg.content}</div>
                            </div>
                            <div
                              className={`text-xs text-gray-500 mt-1 ${
                                msg.role === "user" ? "text-right" : "text-left"
                              }`}
                            ></div>
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {/* Indikator mengetik */}
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                      >
                        <div className="flex flex-row">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-2 bg-purple-100">
                            <Bot size={16} className="text-purple-600" />
                          </div>
                          <div className="p-3 rounded-2xl bg-white border border-gray-200 text-gray-800 rounded-tl-none shadow-sm">
                            <div className="flex space-x-1">
                              <div
                                className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                                style={{ animationDelay: "0ms" }}
                              ></div>
                              <div
                                className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                                style={{ animationDelay: "150ms" }}
                              ></div>
                              <div
                                className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                                style={{ animationDelay: "300ms" }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Form input */}
            <form onSubmit={handleSendMessage} className="border-t p-3 bg-white">
              <div className="flex items-center rounded-full border border-gray-300 bg-white overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ketik pesan..."
                  className="flex-1 px-4 py-2 focus:outline-none text-sm"
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className={`rounded-full p-2 m-1 ${
                    input.trim() && !isLoading
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                </Button>
              </div>
              <div className="text-xs text-center mt-2 text-gray-500">Powered by TeenCode</div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
