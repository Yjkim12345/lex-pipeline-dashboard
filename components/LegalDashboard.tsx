"use client"

import React, { useState } from 'react'
import { Search, Scale, FileText, Database, Shield, Zap, Filter, MoreHorizontal, Copy } from 'lucide-react'

// Dummy data representing AI-processed legal precedents
const mockCases = [
    {
        id: "2020다210679",
        title: "손해배상(의)",
        date: "2023. 11. 16.",
        tags: ["설명의무", "의료과실"],
        summary: "의사가 환자에게 발생할 수 있는 합병증을 제대로 설명하지 않아 환자의 자기결정권을 침해한 사안. 수술 후유증에 대한 AI 유사성 매칭 모델 98% 일치.",
        similarity: 98
    },
    {
        id: "2021도11126",
        title: "사기·사문서위조",
        date: "2022. 05. 26.",
        tags: ["위조", "표현대리"],
        summary: "대리권 없는 자가 권한을 위임받은 것처럼 문서를 위조하여 행사한 경우의 처벌 기준. 갑제1호증의 진정성립 논점 분쟁.",
        similarity: 92
    },
    {
        id: "2019두345",
        title: "조세부과처분취소",
        date: "2021. 09. 09.",
        tags: ["세법", "부당이득"],
        summary: "실질과세의 원칙에 따라 외관상 행위가 아닌 실질적 귀속자에게 과세해야 함을 선명히 한 판결. 법인세 징수 관련 핵심 선례.",
        similarity: 85
    }
]

export default function LegalDashboard() {
    const [query, setQuery] = useState('')

    return (
        <div className="flex h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-slate-100 dark:from-slate-900 dark:via-[#0F172A] dark:to-slate-900">

            {/* Sidebar - Glassmorphic */}
            <aside className="w-20 lg:w-64 flex-shrink-0 border-r border-slate-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl flex flex-col items-center lg:items-start transition-all duration-300">
                <div className="h-20 flex items-center justify-center lg:justify-start lg:px-8 w-full border-b border-slate-200/50 dark:border-slate-800/50">
                    <div className="bg-indigo-500/10 p-2 rounded-xl border border-indigo-500/20">
                        <Scale className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <span className="hidden lg:block ml-3 font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-500 dark:from-indigo-400 dark:to-violet-400">
                        Lex-Pipeline
                    </span>
                </div>

                <nav className="flex-1 w-full py-8 flex flex-col gap-2 px-4">
                    <NavItem icon={<Search />} label="Semantic Search" active />
                    <NavItem icon={<Database />} label="Precedents DB" />
                    <NavItem icon={<FileText />} label="Brief Analysis" />
                    <NavItem icon={<Shield />} label="Security Audits" />
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col relative overflow-hidden">

                {/* Header */}
                <header className="h-20 px-8 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 bg-white/30 dark:bg-slate-900/30 backdrop-blur-md z-10">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Intelligence Hub</h1>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 hidden sm:block">AI-Powered Korean Precedent Vector Search</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full font-medium text-sm transition-all hover:bg-indigo-100 hover:scale-105 active:scale-95 border border-indigo-200/50 dark:border-indigo-500/20">
                            <Zap className="w-4 h-4" />
                            <span>Connect n8n</span>
                        </button>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 border-2 border-white dark:border-slate-800 shadow-sm"></div>
                    </div>
                </header>

                {/* Scrollable Body */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-10 space-y-8 z-0 relative">

                    {/* Ambient Glow Effects */}
                    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-violet-500/20 rounded-full blur-[100px] pointer-events-none" />

                    {/* Search Bar section */}
                    <section className="relative z-10">
                        <div className="max-w-3xl mx-auto flex flex-col shadow-2xl shadow-indigo-500/5 dark:shadow-indigo-500/10 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg border border-white/50 dark:border-slate-700/50 overflow-hidden transition-all focus-within:ring-2 focus-within:ring-indigo-500/50">
                            <div className="flex items-center px-6 py-4">
                                <Search className="w-6 h-6 text-slate-400 mr-4" />
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Ask a legal question or enter a case number (e.g., 손해배상과 설명의무)"
                                    className="w-full bg-transparent border-none text-lg lg:text-xl text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                                />
                                <button className="p-2 ml-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
                                    <Filter className="w-5 h-5 text-slate-400" />
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Results Grid */}
                    <section className="max-w-6xl mx-auto z-10 relative">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Top Semantic Matches</h2>
                            <span className="text-sm text-slate-500">Showing {mockCases.length} results from pgvector</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {mockCases.map((caseItem) => (
                                <div key={caseItem.id} className="group relative flex flex-col bg-white/70 dark:bg-slate-800/50 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-500/30">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="text-xs font-bold text-indigo-500 dark:text-indigo-400 tracking-wider uppercase mb-1 block">
                                                Case {caseItem.id}
                                            </span>
                                            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight">
                                                {caseItem.title}
                                            </h3>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 font-bold text-sm border border-green-500/20">
                                                {caseItem.similarity}%
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-4 flex-1 mb-6 leading-relaxed">
                                        {caseItem.summary}
                                    </p>

                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex flex-wrap gap-2">
                                            {caseItem.tags.map(tag => (
                                                <span key={tag} className="px-2 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                        <button className="text-slate-400 hover:text-indigo-500 transition-colors p-1">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    )
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <button className={`flex items-center w-full px-4 py-3 rounded-xl transition-all duration-200 group ${active ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20' : 'text-slate-500 hover:bg-white/50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100'}`}>
            <div className={`flex-shrink-0 ${active ? 'text-white' : 'text-slate-400 group-hover:text-indigo-500'}`}>
                {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-5 h-5' })}
            </div>
            <span className="hidden lg:block ml-3 font-medium whitespace-nowrap">
                {label}
            </span>
        </button>
    )
}
