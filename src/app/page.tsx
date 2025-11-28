"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Briefcase, TrendingUp, BookOpen } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12 md:py-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg text-foreground">Career Coach</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/chat" className="text-foreground hover:text-primary transition-colors">
            시작하기
          </Link>
          <Link href="/chat">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">로그인</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 rounded-full bg-secondary/50 border border-secondary mb-6">
            <p className="text-sm font-medium text-foreground">AI 기반 커리어 코칭 솔루션</p>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            포트폴리오 기반
            <span className="text-primary"> AI 채용 추천</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            당신의 포트폴리오를 분석하고 최적의 채용 공고, 대회, 인턴십을 추천받으세요. 스펙 로드맵으로 부족한 역량을
            채워나갈 수 있습니다.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/chat">
              <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8 py-6">
                시작하기
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Button
              variant="outline"
              className="w-full sm:w-auto text-base px-8 py-6 border-border hover:bg-muted bg-transparent"
            >
              자세히 알아보기
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 md:px-12 py-16 md:py-24 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">핵심 기능</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">맞춤형 채용 추천</h3>
              <p className="text-muted-foreground">AI가 당신의 스킬과 경험을 분석해 최적의 채용 공고를 추천합니다.</p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">스펙 로드맵</h3>
              <p className="text-muted-foreground">
                부족한 역량을 파악하고 3, 6개월 단위의 구체적인 개선 계획을 받으세요.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">대회 & 인턴십 추천</h3>
              <p className="text-muted-foreground">역량 발전에 도움이 될 공모전과 인턴십 기회를 발견하세요.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">지금 바로 시작하세요</h2>
          <p className="text-lg text-muted-foreground mb-8">
            포트폴리오를 업로드하고 AI 커리어 코치의 맞춤형 조언을 받으세요.
          </p>
          <Link href="/chat">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8 py-6">
              채팅 시작하기
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 px-6 md:px-12 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">Career Coach</span>
            </div>
            <p className="text-sm text-muted-foreground">포트폴리오 기반 AI 커리어 코칭 플랫폼</p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">
                개인정보처리방침
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                약관
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                연락하기
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
