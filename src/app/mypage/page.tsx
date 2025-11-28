"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Sparkles, ArrowLeft, FileText, History, Bookmark } from "lucide-react"

export default function MyPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "files" | "history" | "bookmarks">("profile")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between bg-card">
        <div className="flex items-center gap-3">
          <Link href="/chat" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-foreground">마이페이지</h1>
        </div>
        <Link href="/chat">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">채팅으로 돌아가기</Button>
        </Link>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Profile Section */}
        <div className="mb-8">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">김개발</h2>
              <p className="text-muted-foreground">Frontend Developer • 서울, 대한민국</p>
            </div>
          </div>

          {/* Basic Info Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">전공</p>
              <p className="text-lg font-semibold text-foreground">컴퓨터 공학</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">목표 직무</p>
              <p className="text-lg font-semibold text-foreground">Frontend Engineer</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">가입일</p>
              <p className="text-lg font-semibold text-foreground">2025년 1월</p>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-8">
          <div className="flex gap-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab("profile")}
              className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                activeTab === "profile"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              프로필 정보
            </button>
            <button
              onClick={() => setActiveTab("files")}
              className={`px-4 py-3 font-medium transition-colors border-b-2 flex items-center gap-2 ${
                activeTab === "files"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileText className="w-4 h-4" />
              포트폴리오 파일
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`px-4 py-3 font-medium transition-colors border-b-2 flex items-center gap-2 ${
                activeTab === "history"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <History className="w-4 h-4" />
              추천 기록
            </button>
            <button
              onClick={() => setActiveTab("bookmarks")}
              className={`px-4 py-3 font-medium transition-colors border-b-2 flex items-center gap-2 ${
                activeTab === "bookmarks"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Bookmark className="w-4 h-4" />
              북마크
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "profile" && (
          <div className="max-w-2xl space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">이름</label>
              <Input defaultValue="김개발" className="bg-card border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">이메일</label>
              <Input defaultValue="kim@example.com" className="bg-card border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">전공</label>
              <Input defaultValue="컴퓨터 공학" className="bg-card border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">목표 직무</label>
              <Input defaultValue="Frontend Engineer" className="bg-card border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">관심 기술</label>
              <Input defaultValue="React, TypeScript, Next.js" className="bg-card border-border" />
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">저장</Button>
          </div>
        )}

        {activeTab === "files" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-primary" />
                <div>
                  <p className="font-medium text-foreground">portfolio_2025.pdf</p>
                  <p className="text-sm text-muted-foreground">업로드: 2025년 1월 15일</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                삭제
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-primary" />
                <div>
                  <p className="font-medium text-foreground">resume.docx</p>
                  <p className="text-sm text-muted-foreground">업로드: 2025년 1월 10일</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                삭제
              </Button>
            </div>

            <Button variant="outline" className="w-full bg-transparent">
              새 파일 업로드
            </Button>
          </div>
        )}

        {activeTab === "history" && (
          <div className="space-y-4">
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">2025년 1월 20일</p>
              <h4 className="font-semibold text-foreground mb-2">Frontend Engineer 추천</h4>
              <p className="text-sm text-muted-foreground">3개의 채용 공고와 2개의 대회가 추천되었습니다.</p>
              <Link href="/chat">
                <Button variant="outline" size="sm" className="mt-3 bg-transparent">
                  자세히 보기
                </Button>
              </Link>
            </Card>

            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">2025년 1월 15일</p>
              <h4 className="font-semibold text-foreground mb-2">스펙 로드맵 생성</h4>
              <p className="text-sm text-muted-foreground">6개월 커리어 개발 계획이 생성되었습니다.</p>
              <Link href="/chat">
                <Button variant="outline" size="sm" className="mt-3 bg-transparent">
                  자세히 보기
                </Button>
              </Link>
            </Card>

            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">2025년 1월 10일</p>
              <h4 className="font-semibold text-foreground mb-2">프로필 작성 완료</h4>
              <p className="text-sm text-muted-foreground">프로필 정보가 저장되었습니다.</p>
            </Card>
          </div>
        )}

        {activeTab === "bookmarks" && (
          <div className="space-y-4">
            <Card className="p-6 border-l-4 border-l-primary">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-foreground">Frontend Engineer</h4>
                  <p className="text-sm text-muted-foreground">Tech Corp</p>
                </div>
                <span className="text-sm font-semibold text-accent">85% 매칭</span>
              </div>
              <div className="flex gap-2 mt-3">
                <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">React</span>
                <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">TypeScript</span>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-l-primary">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-foreground">AI/ML 해커톤 2025</h4>
                  <p className="text-sm text-muted-foreground">기술 대회</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">AI 기반 웹 서비스 개발</p>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
