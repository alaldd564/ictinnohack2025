"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Upload, Loader2 } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function ChatInterface({ onRecommendationUpdate }: { onRecommendationUpdate?: (data: any) => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        '안녕하세요! 포트폴리오 기반 AI 커리어 코치입니다. 채용 공고, 대회, 인턴십을 추천해드릴 수 있습니다.\n\n시작하려면 "내 파일 불러오기"를 클릭하거나, 직접 당신의 경험을 말씀해주세요.',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "좋습니다! 당신의 스킬을 분석했습니다. 다음과 같은 포지션들을 추천할 수 있습니다:\n\n1. Frontend Engineer - 매칭도 85%\n2. Full Stack Developer - 매칭도 78%\n3. React Specialist - 매칭도 92%",
        "당신의 경험으로 보아 다음 대회들이 좋을 것 같습니다:\n\n- AI/ML 해커톤 2025\n- 웹개발 공모전\n- 스타트업 피칭 대회",
        "추천 인턴십 프로그램을 찾았습니다:\n\n1. 네이버 Summer Internship\n2. 당근마켓 인턴십\n3. 토스 신입 대신 인턴\n\n각 프로그램의 요구사항 분석을 원하시면 말씀해주세요!",
      ]

      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])

      // Mock recommendation update
      if (onRecommendationUpdate) {
        onRecommendationUpdate({
          jobs: [
            { title: "Frontend Engineer", company: "Tech Corp", match: 85 },
            { title: "Full Stack Developer", company: "StartUp Inc", match: 78 },
            { title: "React Specialist", company: "Web Solutions", match: 92 },
          ],
        })
      }

      setIsLoading(false)
    }, 800)
  }

  const handleFileUpload = () => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: "[포트폴리오 파일 업로드]",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    setTimeout(() => {
      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content:
          "파일을 성공적으로 불러왔습니다! 분석 중입니다...\n\n발견된 정보:\n- 기술 스택: React, Node.js, Python, TypeScript\n- 경험: 3개 프로젝트, 1년 인턴십\n- 학력: 컴퓨터 공학 전공\n\n이제 어떤 직무를 목표로 할까요?",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-lg whitespace-pre-wrap ${
                message.role === "user"
                  ? "bg-primary text-primary-foreground rounded-br-none"
                  : "bg-card text-foreground border border-border rounded-bl-none"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-card text-foreground border border-border px-4 py-3 rounded-lg rounded-bl-none flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">답변 작성 중...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-border p-6 bg-card">
        <div className="space-y-3">
          {/* Action Buttons */}
          <div className="flex gap-2 flex-wrap">
            <Button onClick={handleFileUpload} variant="outline" size="sm" className="gap-2 bg-transparent">
              <Upload className="w-4 h-4" />내 파일 불러오기
            </Button>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              채용 공고 분석
            </Button>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              스펙 로드맵
            </Button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="메시지를 입력하세요..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">전송</span>
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
