"use client"

import dynamic from "next/dynamic"

// Import ChatBot dengan dynamic untuk menghindari error SSR
const ChatBot = dynamic(() => import("./chat-bot"), {
  ssr: false,
})

export default function ChatBotWrapper() {
  return <ChatBot />
}
