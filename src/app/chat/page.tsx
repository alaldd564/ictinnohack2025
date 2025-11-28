"use client"

import { useState } from "react"
import Link from "next/link"
import { ChatInterface } from "@/components/chat-interface"
import { RecommendationPanel } from "@/components/recommendation-panel"
import { Button } from "@/components/ui/button"
import { Menu, X, Sparkles } from "lucide-react"

export default function ChatPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [recommendationData, setRecommendationData] = useState({})

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border px-4 md:px-6 py-3 md:py-4 flex items-center justify-between bg-card">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg text-foreground hidden sm:inline">Career Coach</span>
        </Link>

        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden text-foreground">
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/mypage">
            <Button variant="outline" size="sm">
              마이페이지
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" size="sm">
              로그아웃
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <ChatInterface onRecommendationUpdate={setRecommendationData} />
        </div>

        {/* Recommendation Sidebar */}
        <div
          className={`w-full md:w-96 border-l border-border flex flex-col transition-transform duration-300 ${
            isSidebarOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"
          } md:static fixed right-0 top-0 md:top-auto md:relative h-screen md:h-auto md:border-l z-40`}
        >
          <RecommendationPanel data={recommendationData} />
        </div>
      </div>
    </div>
  )
}
