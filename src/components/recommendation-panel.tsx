"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Briefcase, Trophy, TrendingUp, Heart } from "lucide-react"

interface RecommendationData {
  jobs?: Array<{ title: string; company: string; match: number }>
  competitions?: Array<{ name: string; category: string }>
  roadmap?: Array<{ month: string; skills: string[] }>
}

export function RecommendationPanel({ data }: { data: RecommendationData }) {
  const [activeTab, setActiveTab] = useState<"jobs" | "competitions" | "roadmap">("jobs")
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set())

  const toggleBookmark = (id: string) => {
    const newBookmarks = new Set(bookmarks)
    if (newBookmarks.has(id)) {
      newBookmarks.delete(id)
    } else {
      newBookmarks.add(id)
    }
    setBookmarks(newBookmarks)
  }

  const mockJobs = [
    { id: "1", title: "Frontend Engineer", company: "Tech Corp", match: 85, skills: ["React", "TypeScript"] },
    { id: "2", title: "Full Stack Developer", company: "StartUp Inc", match: 78, skills: ["Node.js", "React"] },
    { id: "3", title: "React Specialist", company: "Web Solutions", match: 92, skills: ["React", "Next.js"] },
  ]

  const mockCompetitions = [
    { id: "1", name: "AI/ML 해커톤 2025", category: "기술", description: "AI 기반 웹 서비스 개발" },
    { id: "2", name: "웹개발 공모전", category: "개발", description: "혁신적인 웹 서비스 아이디어" },
    { id: "3", name: "스타트업 피칭 대회", category: "사업", description: "초기 스타트업 기업" },
  ]

  const mockRoadmap = [
    { month: "1개월", skills: ["TypeScript 심화", "Testing 학습"] },
    { month: "3개월", skills: ["Next.js 프로젝트 1개", "AWS 기초"] },
    { month: "6개월", skills: ["시스템 디자인 학습", "오픈소스 기여"] },
  ]

  return (
    <div className="flex flex-col h-full bg-card border-l border-border">
      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab("jobs")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "jobs"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Briefcase className="w-4 h-4" />
            채용
          </div>
        </button>
        <button
          onClick={() => setActiveTab("competitions")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "competitions"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Trophy className="w-4 h-4" />
            대회
          </div>
        </button>
        <button
          onClick={() => setActiveTab("roadmap")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "roadmap"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <TrendingUp className="w-4 h-4" />
            로드맵
          </div>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {activeTab === "jobs" && (
          <div className="space-y-3">
            {mockJobs.map((job) => (
              <Card key={job.id} className="p-4 hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-sm">{job.title}</h4>
                    <p className="text-xs text-muted-foreground">{job.company}</p>
                  </div>
                  <button
                    onClick={() => toggleBookmark(job.id)}
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Heart className="w-4 h-4" fill={bookmarks.has(job.id) ? "currentColor" : "none"} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 flex-wrap">
                    {job.skills.map((skill) => (
                      <span key={skill} className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="text-sm font-semibold text-accent">{job.match}%</div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "competitions" && (
          <div className="space-y-3">
            {mockCompetitions.map((comp) => (
              <Card key={comp.id} className="p-4 hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-semibold text-foreground text-sm">{comp.name}</h4>
                  <button
                    onClick={() => toggleBookmark(comp.id)}
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Heart className="w-4 h-4" fill={bookmarks.has(comp.id) ? "currentColor" : "none"} />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{comp.description}</p>
                <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">{comp.category}</span>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "roadmap" && (
          <div className="space-y-3">
            {mockRoadmap.map((item, idx) => (
              <Card key={idx} className="p-4">
                <h4 className="font-semibold text-foreground text-sm mb-2">{item.month}</h4>
                <ul className="space-y-1">
                  {item.skills.map((skill) => (
                    <li key={skill} className="text-xs text-muted-foreground flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
